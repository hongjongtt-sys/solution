// 학습 관리 탭 — 문항별 ○/△/× 채점, 에빙하우스 복습, 개념카드 '익힘', 오늘 시간표, 진도, 단원 등록, D-day
// 저장: 이 기기(localStorage) + 구글 로그인 시 Firebase 'math-make' → planner/{uid}/data/main (본인만 읽기·쓰기)
(function(){
const KEY = '__plan';
const LS = 'plan_v1';
const IV = [1,3,7,14,30,60];
const IVL = ['1일','3일','7일','14일','30일','60일'];
const FB_CFG = {
  apiKey: "AIzaSyD0ch1dGyfJ1SJQIwvCP7OH38d7suMmMU0",
  authDomain: "math-make.firebaseapp.com",
  projectId: "math-make",
  storageBucket: "math-make.firebasestorage.app",
  messagingSenderId: "47084353821",
  appId: "1:47084353821:web:8b8894c96f6635d25d49f4"
};
const FBV = '10.12.2';
const DIFF = {'현대대수학':95,'해석학':85,'복소해석학':82,'위상수학':80,'미분기하학':80,'수학교육론':75,'확률과 통계':72,'정수론':70,'이산수학':70,'교육학':70,'선형대수학':68,'미적분학':65};

// ── 상태 ──
let ST = {grades:{}, cards:{}, units:{}, ivw:{}, settings:{}, week:{}, flags:{}, act:{}};
try { const c = JSON.parse(localStorage.getItem(LS)||'null'); if (c) ST = Object.assign(ST, c); } catch(e){}
function cache(){ try { localStorage.setItem(LS, JSON.stringify(ST)); } catch(e){} }
let PT = 'today';
let SYNC = {state:'local', msg:'이 기기에만 저장 중 (로그인하면 집·학교·폰이 맞춰져요)'};
let FB = null, USER = null, REF = null, UNSUB = null, FIRST = true;

function today(){ const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function addDays(s, n){ const d = new Date(s+'T00:00:00'); d.setDate(d.getDate()+n); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function diffDays(a, b){ return Math.round((new Date(b+'T00:00:00') - new Date(a+'T00:00:00'))/86400000); }
function sett(){ return Object.assign({exam:'', start:'09:00', hours:6, brk:true, brkStart:'12:00', brkLen:60}, ST.settings||{}); }

// ── 저장 ──
function save(sec, key, val) {
  if (key === null) ST[sec] = val; else { ST[sec] = ST[sec] || {}; ST[sec][key] = val; }
  cache();
  if (FB && USER && REF) {
    setStatus('sync', '저장 중…');
    const part = key === null ? {[sec]: val} : {[sec]: {[key]: val}};
    FB.setDoc(REF, part, {merge:true}).then(()=>setStatus('ok')).catch(e=>setStatus('err', '저장 실패 — 이 기기에는 저장됐어요 ('+(e.code||e.message)+')'));
  }
}
function setStatus(s, m) {
  SYNC = {state:s, msg: m || (s==='ok' ? `☁ 동기화됨 · ${USER?USER.email:''}` : SYNC.msg)};
  const el = document.getElementById('plan-sync'); if (el) { el.textContent = SYNC.msg; el.className = 'plan-sync s-'+s; }
}
// 두 상태 합치기: 항목마다 t(저장 시각)가 늦은 쪽
function mergeSec(a, b) {
  const out = Object.assign({}, a||{});
  Object.keys(b||{}).forEach(k => { const x = out[k], y = b[k]; if (!x || (y && (y.t||0) >= (x.t||0))) out[k] = y; });
  return out;
}

// ── Firebase (불러오기 실패해도 앱은 이 기기 저장으로 동작) ──
function fbInit() {
  const u = m => `https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}.js`;
  Promise.all([import(u('app')), import(u('auth')), import(u('firestore'))]).then(([A, Au, F]) => {
    const app = A.initializeApp(FB_CFG);
    const auth = Au.getAuth(app), db = F.getFirestore(app);
    FB = {auth, db, setDoc:F.setDoc, doc:F.doc, onSnapshot:F.onSnapshot,
      login: () => Au.signInWithPopup(auth, new Au.GoogleAuthProvider()),
      logout: () => Au.signOut(auth)};
    Au.onAuthStateChanged(auth, user => {
      USER = user; if (UNSUB) { UNSUB(); UNSUB = null; }
      if (!user) { REF = null; setStatus('local', '이 기기에만 저장 중 (로그인하면 집·학교·폰이 맞춰져요)'); rerender(); return; }
      REF = F.doc(db, 'planner', user.uid, 'data', 'main'); FIRST = true;
      setStatus('sync', '불러오는 중…');
      UNSUB = F.onSnapshot(REF, snap => {
        const R = snap.exists() ? snap.data() : {};
        if (FIRST) {
          FIRST = false;
          // 처음 로그인: 이 기기 기록 중 더 새로운 것을 서버에 올림
          const up = {};
          ['grades','cards','units','ivw','demo','week','flags','act'].forEach(sec => {
            const m = {}; Object.keys(ST[sec]||{}).forEach(k => { const x = ST[sec][k], y = (R[sec]||{})[k]; if (x && (!y || (x.t||0) > (y.t||0))) m[k] = x; });
            if (Object.keys(m).length) up[sec] = m;
          });
          if (ST.settings && ST.settings.t && (!R.settings || (R.settings.t||0) < ST.settings.t)) up.settings = ST.settings;
          if (Object.keys(up).length) F.setDoc(REF, up, {merge:true}).catch(()=>{});
        }
        ['grades','cards','units','ivw','demo','week','flags','act'].forEach(sec => { ST[sec] = mergeSec(ST[sec], R[sec]); });
        if (R.settings && (!ST.settings || (R.settings.t||0) >= (ST.settings.t||0))) ST.settings = R.settings;
        cache(); setStatus('ok'); rerender();
      }, e => setStatus('err', '불러오기 실패 — '+(e.code||e.message)));
    });
  }).catch(e => { setStatus('local', '로그인 기능을 불러오지 못했어요 (인터넷 확인) — 이 기기에만 저장 중'); });
}
window.planLogin = function() {
  if (!FB) { alert('로그인 기능을 아직 불러오지 못했어요. 인터넷 연결을 확인한 뒤 새로고침해 주세요.'); return; }
  FB.login().catch(e => { if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') alert('로그인 실패: '+(e.code||e.message)); });
};
window.planLogout = function() { if (FB && confirm('로그아웃할까요? 이 기기에 저장된 기록은 남아 있어요.')) FB.logout(); };

// ── 문항 목록 (기출·예상·실전) ──
let UNI = null;
function plabel(p) {
  if (p.type === '교육학') return `${p.year} 교육학`;
  const n = String(p.id).replace(/^\d{4}[ab]?-?/, '');
  return `${p.year} ${/^전공/.test(p.type) ? p.type.slice(2) : p.type+' '}${n}번`;
}
function kindOfP(p) { return p.essay ? '논술형' : (p.kind || (p.pts<=2 ? '기입형' : '서술형')); }
function universe() {
  if (UNI) return UNI;
  const out = [];
  Object.keys(window.SUBJECTS||{}).forEach(subj => {
    (window.SUBJECTS[subj].problems||[]).filter(p => p.type !== '이론').forEach(p => out.push({k:subj+'|'+p.id, subj, id:p.id, src:'기출', year:p.year, type:p.type, pts:p.pts||0, kind:kindOfP(p), cat:p.cat, sub:p.sub, subName:p.subName||'', label:plabel(p), title:p.title||''}));
    (window.yqList ? yqList(subj) : []).forEach(p => out.push({k:subj+'|'+p.id, subj, id:p.id, src:'예상', pts:p.pts||0, kind:kindOfP(p), cat:p.cat, sub:p.sub, subName:p.subName||'', label:`예상 ${p.no}`, title:p.title||''}));
  });
  (window.setsList ? setsList() : []).forEach(no => {
    const S = setsBuild(no); if (!S) return;
    ['E','A','B'].forEach(sec => (S[sec]||[]).forEach(p => out.push({k:'실전|'+p.id, subj:p.subj, id:p.id, src:'실전', set:no, sec, pts:p.pts||0, kind:p.kind, cat:p.cat, sub:p.sub, subName:p.subName||'', label:`실전 ${no}회 ${sec==='E'?'교육학':(sec==='A'?'A':'B')+p.no+'번'}`, title:''})));
  });
  (window.IVW || []).forEach(q => out.push({k:'면접|'+q.id, subj:'면접', id:q.id, src:'면접', year:q.year, set:q.set, ivkind:q.kind, pts:0, kind:'면접', cat:q.topic, sub:null, subName:q.topic, label:`${q.year==='예상'?q.set:q.year}${q.origin?' '+(q.region||({'초등':'초등→고등','비교과':'비교과→고등','자체':'자체→고등'})[q.origin]):''} ${({'구상1':'구상형 1','구상2':'구상형 2','구상3':'구상형 3','즉답':'즉답형'})[q.kind]}`, title:q.ask}));
  (window.DEMO || []).forEach(q => out.push({k:'실연|'+q.id, subj:'실연', id:q.id, src:'실연', year:q.year, pts:0, kind:'실연', dkind:q.kind, cat:q.area, sub:null, subName:q.area, label:`${q.year==='예상'?'예상':q.year} ${q.grade} ${q.kind==='지도안'?'지도안+실연':'실연'}`, title:q.topic}));
  UNI = {list: out, by: Object.fromEntries(out.map(x => [x.k, x]))};
  return UNI;
}
window.planStore = {get:(sec,k) => ((ST[sec]||{})[k]) || null, set:(sec,k,v) => save(sec, k, v)};
function rec(k) { const r = (ST.grades||{})[k]; return r && r.r ? r : null; }

// ── 채점 ──
function strip(r) { if (!r) return null; const o = Object.assign({}, r); delete o.prev; return o; }
window.planGrade = function(k, g) {
  const cur = rec(k), td = today();
  let nr;
  if (cur && cur.r === g && cur.d === td) {
    nr = cur.prev ? Object.assign({}, cur.prev, {t:Date.now()}) : {r:null, t:Date.now()};   // 같은 날 같은 버튼 → 되돌리기
  } else {
    let w, s, done = false;
    if (g === 'x') { w = true; s = 0; }
    else if (g === 't') { w = true; s = cur && cur.w ? cur.s : 0; }
    else { if (cur && cur.w) { s = cur.s + 1; w = s < IV.length; done = !w; if (done) s = IV.length - 1; } else { w = false; s = 0; done = !!(cur && cur.done); } }
    nr = {r:g, d:td, w, s, done, due: w ? addDays(td, IV[s]) : null, n:(cur ? (cur.n||1) : 0) + 1, t:Date.now(), prev: strip(cur)};
  }
  save('grades', k, nr);
  if (nr.r) markAct();
  refreshMarks();
  if (CUR_SUBJ === KEY) planRender(true);
};
function statusText(r) {
  if (!r) return '';
  if (!r.w) return r.done ? '복습 완료' : '';
  const dd = diffDays(today(), r.due);
  return dd <= 0 ? '복습 차례' : `복습 D-${dd}`;
}
function barInner(k) {
  const r = rec(k), v = r ? r.r : '';
  const b = (g, t) => `<button class="gb g-${g}${v===g?' on':''}" onclick="event.stopPropagation();planGrade(this.closest('.gbar').dataset.k,'${g}')" title="${g==='o'?'맞음':g==='t'?'애매함(절반)':'틀림'}">${t}</button>`;
  const st = statusText(r);
  return b('o','○') + b('t','△') + b('x','×') + (st ? `<span class="gst${/차례/.test(st)?' due':''}">${st}</span>` : '');
}
window.gradeBar = function(k) { return `<div class="gbar" data-k="${esc(k)}" onclick="event.stopPropagation()">${barInner(k)}</div>`; };
// 개념카드 익힘
function cardOn(k) { const c = (ST.cards||{})[k]; return !!(c && c.on); }
window.cardChk = function(k) { return `<span class="cchk${cardOn(k)?' on':''}" data-k="${esc(k)}" onclick="event.preventDefault();event.stopPropagation();planCard(this.dataset.k)" title="익힘 체크">✓</span>`; };
window.planCard = function(k) { save('cards', k, {on:!cardOn(k), d:today(), t:Date.now()}); refreshMarks(); };
function refreshMarks() {
  document.querySelectorAll('.gbar').forEach(el => el.innerHTML = barInner(el.dataset.k));
  document.querySelectorAll('.cchk').forEach(el => el.classList.toggle('on', cardOn(el.dataset.k)));
  updDday();
}
function rerender() { if (CUR_SUBJ === KEY) planRender(true); else refreshMarks(); }

// 기존 카드에 채점 버튼 붙이기
const _card = window.cardHtml;
window.cardHtml = function(p) {
  const h = _card(p);
  if (!p || p.type === '이론') return h;
  return h.replace(/(<div class="card-title">[\s\S]*?<\/div>)/, '$1' + gradeBar(CUR_SUBJ + '|' + p.id));
};

// ── 이동 ──
function subjBtn(subj) { return [...document.querySelectorAll('.subj-btn')].find(b => (b.getAttribute('onclick')||'').includes(`selSubj('${subj}'`)); }
function viewOn(v) { document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('on', b.dataset.v === v)); }
window.planGo = function(k) {
  const it = universe().by[k]; if (!it) return;
  if (it.src === '면접') { if (window.ivwGo) ivwGo(it.id); return; }
  if (it.src === '실연') { if (window.demoGo) demoGo(it.id); return; }
  if (it.src === '실전') {
    selSubj('__sets', subjBtn('__sets')); setPick(it.set); setSec(it.sec);
    setTimeout(() => { const el = document.getElementById('c-'+it.id); if (el) el.scrollIntoView({behavior:'smooth', block:'start'}); }, 200);
    return;
  }
  selSubj(it.subj, subjBtn(it.subj));
  if (it.src === '예상') { jumpYQ(it.id); return; }
  CUR_VIEW = 'year'; viewOn('year'); CUR_YEAR = null; CUR_CAT = null; render(); jumpTo(it.id);
};
window.planSub = function(subj, cat, sid, v) {
  selSubj(subj, subjBtn(subj));
  CUR_VIEW = v; viewOn(v);
  if (v === 'theory') { thSel(cat, sid); }
  else if (v === 'yq') { yqSel(cat, sid); }
  else { CUR_FCAT = cat; CUR_SUB = sid; render(); }
  window.scrollTo({top:0});
};

// ── D-day ──
function dday() { const e = sett().exam; if (!e) return null; return diffDays(today(), e); }
function updDday() {
  const el = document.getElementById('dday'); if (!el) return;
  const d = dday();
  el.textContent = d === null ? '' : d > 0 ? `D-${d}` : d === 0 ? 'D-DAY' : `D+${-d}`;
  el.style.display = d === null ? 'none' : '';
}

// ── 복습 대상 ──
function dueItems() {
  const U = universe(), td = today(), out = [];
  Object.keys(ST.grades||{}).forEach(k => { const r = rec(k); if (!r || !r.w || !r.due) return; const it = U.by[k]; if (!it) return; out.push(Object.assign({}, it, {r, dd: diffDays(td, r.due)})); });
  return out.sort((a,b) => a.dd - b.dd);
}
function unitList() { return Object.entries(ST.units||{}).filter(([id,u]) => u && !u.del).map(([id,u]) => Object.assign({id}, u)).sort((a,b) => (b.date||'').localeCompare(a.date||'')); }
function unitDue() {
  const td = today(), out = [];
  unitList().forEach(u => IV.forEach((iv, i) => { if (!(u.rv||[])[i]) { const due = addDays(u.date, iv); if (due <= td) out.push({u, i, due, dd: diffDays(td, due)}); } }));
  return out;
}
function minOf(it) { return it.kind === '실연' ? 25 : it.kind === '면접' ? 6 : it.kind === '논술형' ? 40 : it.kind === '서술형' ? 15 : 8; }

// ── 진도 계산 ──
function subRows(subj) {
  const SUBS = (window.V2SUBS||{})[subj] || {}, S = window.SUBJECTS[subj] || {}, ids = new Set((S.problems||[]).map(p=>p.id));
  let B = null; try { B = window.theoryBook ? theoryBook(subj) : null; } catch(e){}
  const rows = [];
  Object.keys(SUBS).forEach(cat => SUBS[cat].forEach(([sid, name, pids]) => {
    const ps = (pids||[]).filter(id => ids.has(id));
    const g = ps.map(id => rec(subj+'|'+id)).filter(Boolean);
    const cks = B && B.bySub[cat+'/'+sid] ? B.bySub[cat+'/'+sid].cards : [];
    rows.push({subj, cat, sid, name, freq: subj==='교육학' ? (pids||[]).length : ps.length, n: ps.length, graded: g.length,
      ok: g.filter(r=>r.r==='o').length, half: g.filter(r=>r.r==='t').length, bad: g.filter(r=>r.r==='x').length,
      cards: cks.length, cardOn: cks.filter(k => cardOn(subj+'|'+k)).length});
  }));
  return rows;
}
function acc(o, t, n) { const g = o + t + n; return g ? Math.round((o + t*0.5) / g * 100) : null; }

// ── 시간표 ──
let SCHED = null;
function hm(s) { const p = String(s||'0:0').split(':'); return (parseInt(p[0])||0)*60 + (parseInt(p[1])||0); }
function mh(m) { m = ((Math.round(m)%1440)+1440)%1440; return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); }
function fdur(m) { m = Math.round(m); const h = Math.floor(m/60), r = m%60; return h && r ? `${h}시간 ${r}분` : h ? `${h}시간` : `${r}분`; }
function newPool() {
  const pool = [];
  Object.keys(window.SUBJECTS||{}).forEach(subj => subRows(subj).forEach(r => {
    const tot = r.n + r.cards; if (!tot) return;
    const done = r.graded + r.cardOn; if (done >= tot) return;
    pool.push(Object.assign({}, r, {score: (r.freq || 0.5) * (1 - done/tot)}));
  }));
  return pool.sort((a,b) => b.score - a.score);
}
window.planSchedule = function() {
  const s = sett(), start = hm(s.start), total = Math.round((+s.hours||0)*60);
  if (!total) { alert('공부 가능 시간을 입력해 주세요'); return; }
  const tasks = [];
  // 1) 문항 복습: 밀린 것 → 오늘, 과목별로 50분 이내 묶음
  const due = dueItems().filter(x => x.dd <= 0);
  const bySubj = {}; due.forEach(x => (bySubj[x.subj] = bySubj[x.subj] || []).push(x));
  Object.keys(bySubj).sort((a,b) => Math.min(...bySubj[a].map(x=>x.dd)) - Math.min(...bySubj[b].map(x=>x.dd))).forEach(subj => {
    let cur = null;
    bySubj[subj].forEach(x => { const m = minOf(x); if (!cur || cur.min + m > 50) { cur = {kind:'rev', subj, items:[], min:0, late: false}; tasks.push(cur); } cur.items.push(x); cur.min += m; if (x.dd < 0) cur.late = true; });
  });
  // 2) 등록 단원 복습
  unitDue().forEach(x => { const d = DIFF[x.u.subj] || 70; tasks.push({kind:'unit', subj:x.u.subj, x, min: Math.round(25 + (d-65)/30*20), late: x.dd < 0}); });
  // 3) 새로 공부할 소단원 (빈출 먼저, 같은 과목 연속 피하기)
  const pool = newPool(); let last = tasks.length ? tasks[tasks.length-1].subj : null, used = 0;
  while (pool.length && used < 12) {
    let i = pool.findIndex(p => p.subj !== last); if (i < 0) i = 0;
    const p = pool.splice(i, 1)[0]; last = p.subj; used++;
    const d = DIFF[p.subj] || 70;
    tasks.push({kind:'new', subj:p.subj, p, min: Math.round(50 + (d-65)/30*30)});
  }
  const blocks = []; let clock = start, left = total, brkDone = !s.brk;
  const bS = hm(s.brkStart), bL = +s.brkLen || 0;
  for (const t of tasks) {
    if (left < 15) break;
    if (!brkDone && bL > 0 && clock >= bS) { blocks.push({kind:'break', start:clock, end:clock+bL}); clock += bL; brkDone = true; }
    let dur = Math.min(t.min, left);
    if (!brkDone && bL > 0 && clock < bS && clock + dur > bS) {
      const before = bS - clock;
      if (before >= 20) { blocks.push(Object.assign({}, t, {start:clock, end:bS})); left -= before; dur -= before; clock = bS; }
      blocks.push({kind:'break', start:clock, end:clock+bL}); clock += bL; brkDone = true;
      if (dur < 10) continue;
      if (before >= 20) { blocks.push(Object.assign({}, t, {start:clock, end:clock+dur, cont:true})); clock += dur; left -= dur; continue; }
    }
    blocks.push(Object.assign({}, t, {start:clock, end:clock+dur})); clock += dur; left -= dur;
  }
  SCHED = {blocks, end: clock, used: total - left, made: today()};
  planRender(true);
};
window.planSet = function(field, val) {
  const s = Object.assign(sett(), {[field]: val, t: Date.now()});
  save('settings', null, s); updDday();
  if (field === 'exam') planRender(true);
};

// ── 단원 등록 ──
window.planUnitAdd = function() {
  const subj = document.getElementById('pu-subj').value, name = document.getElementById('pu-name').value.trim(), date = document.getElementById('pu-date').value || today();
  if (!name) { alert('단원 이름을 입력해 주세요'); return; }
  const id = 'u' + Date.now();
  save('units', id, {subj, name, date, rv:[false,false,false,false,false,false], t:Date.now()});
  planRender(true);
};
window.planUnitDel = function(id) { if (!confirm('이 단원을 지울까요?')) return; save('units', id, {del:true, t:Date.now()}); planRender(true); };
window.planUnitRv = function(id, i) { const u = Object.assign({}, ST.units[id]); u.rv = (u.rv||[false,false,false,false,false,false]).slice(); u.rv[i] = !u.rv[i]; u.t = Date.now(); save('units', id, u); planRender(true); };

// ── 채점 입력 화면 상태 ──
let GSRC = '기출', GSUBJ = null, GYEAR = null, GSET = null, GSEC = 'A', GCAT = null, GSUB = null;
window.planG = function(f, v) {
  if (f==='src') { if (GSRC !== v) GSET = null; GSRC = v; } else if (f==='subj') { GSUBJ = v; GYEAR = null; GCAT = null; GSUB = null; } else if (f==='year') GYEAR = v; else if (f==='set') GSET = v; else if (f==='sec') GSEC = v; else if (f==='sub') { const [c,s] = v.split('/'); GCAT = c; GSUB = s; }
  planRender(true);
};
window.planTab = function(t) { PT = t; planRender(); window.scrollTo({top:0}); };

// ── 화면 ──
const TABS = [['today','🗓 오늘'],['review','🔁 복습'],['grade','✍ 채점 입력'],['prog','📊 진도'],['units','📌 단원'],['set','⚙ 설정']];
function navHtml() {
  return `<div class="plan-tabs">${TABS.map(([id,n]) => `<button class="plan-tab${PT===id?' on':''}" onclick="planTab('${id}')">${n}</button>`).join('')}</div>
  <div id="plan-sync" class="plan-sync s-${SYNC.state}">${esc(SYNC.msg)}</div>`;
}
function itemRow(it, extra) {
  return `<div class="pi"><div class="pi-m" onclick="planGo('${esc(it.k)}')"><div class="pi-t">${esc(it.label)} <span class="pi-s">${esc(it.subj)}${it.subName?' › '+esc(it.subName):''}</span></div>${extra?`<div class="pi-x">${extra}</div>`:''}</div>${gradeBar(it.k)}</div>`;
}
function stageTxt(r) { return `${r.s+1}차 복습 (${IVL[r.s]} 간격) · 마지막 ${r.r==='x'?'×':'△'} ${r.d.slice(5).replace('-','/')}`; }
function loginBox() {
  if (USER) return '';
  return `<div class="plan-login"><b>구글 로그인</b>하면 집·학교 컴퓨터와 폰의 기록이 자동으로 맞춰져요. 로그인하지 않아도 이 기기에는 저장돼요.<button class="pbtn pri" onclick="planLogin()">구글로 로그인</button></div>`;
}

// ── 이번 주 목표 (날짜별 할당 없음 · 못 한 것은 조용히 다음 주로) ──
const MONTH_GOALS = {
  1: ['주제노트 「군·환 기초부터 갈루아·실로우까지」 2~3절 (Part 0 → 실로우 순서)', '확률과 통계 기출 6문항', '수교론 암기노트 3번 이상'],
  2: ['주제노트 갈루아 단계 1~2개 + 예제', '현대대수 기출 3문항', '확통 △·× 다시 풀기', '수교론 암기노트 3번 이상'],
  3: ['선형대수 기출 5문항 (평일)', '주말: 갈루아 마무리 · 현대대수 △·× 다시', '수교론 2회독 (틈새)'],
  4: ['선형대수 / 정수론 기출 5문항 (평일)', '주말: 해석학 1소단원', '교육학 답안 블록 반 영역'],
  5: ['정수론 / 이산수학 기출 5문항 (평일)', '주말: 해석학 1소단원', '교육학 답안 블록 반 영역'],
  6: ['복소해석 / 미적분 기출 5문항 (평일)', '주말: 해석학 1소단원', '교육학 답안 블록 반 영역'],
  7: ['해석학 소단원 2개', '미분기하 계산형 소단원 1개', '교육학 1영역'],
  8: ['△·× 문항 다시 풀기 20문항', '서술형 절반 확보 문장 써 보기 5문항', '수교론 · 교육학 반복'],
  9: ['실전 세트 1회 (출력해서 시간 재기)', '위상 빈출 유형 1개', '틀린 문항 다시 풀기'],
  10: ['실전 세트 1회', '× 문항 다시 풀기', '수교 키워드 · 교육학 블록 반복'],
  11: ['× 문항만 다시 풀기', '수교 키워드 · 교육학 블록', '출력물로만 공부하기'],
  12: ['작년 시험지 다시 풀어 ○△× 기록하기 (진단)', '주제노트 기호 사전 훑어보기', '수교론 암기노트 시작']
};
const POST_EXAM = ['2차 면접 3문항 녹음 연습', '수업실연 2문제 구상 · 실연', '지역 기출 경향 확인'];
let GEDIT = false;
function weekKey(s) { const d = new Date(s+'T00:00:00'); return addDays(s, -((d.getDay()+6)%7)); }
function monthDefaults(wk) {
  const e = sett().exam, m = +wk.slice(5,7);
  if (m === 12 && e && today() > e && today().slice(0,4) === e.slice(0,4)) return POST_EXAM;
  return MONTH_GOALS[m] || [];
}
function prevWeekEntry(wk) {
  const ks = Object.keys(ST.week||{}).filter(k => k < wk && ST.week[k] && ST.week[k].items).sort();
  return ks.length ? ST.week[ks[ks.length-1]] : null;
}
function weekGoals() {
  const wk = weekKey(today());
  let W = (ST.week||{})[wk];
  if (!W || !W.items) {
    const prev = prevWeekEntry(wk), items = [], seen = new Set();
    (prev ? prev.items : []).filter(x => !x.done).forEach(x => { if (!seen.has(x.tx)) { seen.add(x.tx); items.push({id:'g'+items.length+Date.now(), tx:x.tx, done:false, carry:true}); } });
    monthDefaults(wk).forEach(tx => { if (!seen.has(tx)) { seen.add(tx); items.push({id:'g'+items.length+Date.now(), tx, done:false}); } });
    W = {items, t:Date.now()};
    save('week', wk, W);
  }
  return {wk, W};
}
function saveWeek(fn) { const {wk, W} = weekGoals(); const nw = {items: W.items.map(x => Object.assign({}, x)), t: Date.now()}; fn(nw.items); save('week', wk, nw); }
window.planGoal = function(op, id) {
  if (op === 'toggle') { saveWeek(L => { const x = L.find(y => y.id === id); if (x) { x.done = !x.done; if (x.done) markAct(); } }); }
  else if (op === 'del') saveWeek(L => { const i = L.findIndex(y => y.id === id); if (i >= 0) L.splice(i, 1); });
  else if (op === 'add') { const el = document.getElementById('pg-new'); const tx = (el && el.value || '').trim(); if (!tx) return; saveWeek(L => L.push({id:'g'+Date.now(), tx, done:false})); }
  else if (op === 'defaults') saveWeek(L => monthDefaults(weekKey(today())).forEach(tx => { if (!L.some(y => y.tx === tx)) L.push({id:'g'+Math.random().toString(36).slice(2,8), tx, done:false}); }));
  else if (op === 'edit') GEDIT = !GEDIT;
  planRender(true);
};
function markAct() { const td = today(); if (!(ST.act||{})[td]) save('act', td, {t:Date.now()}); }
// 월말 한 번만: 지난달 마지막 목표 중 남은 것이 많으면 범위를 줄일지 묻기
function monthAsk() {
  const mk = 'ask' + today().slice(0,7);
  if ((ST.flags||{})[mk]) return '';
  const wk = weekKey(today()), first = today().slice(0,7) + '-01';
  const ks = Object.keys(ST.week||{}).filter(k => k < first && k < wk).sort();
  if (!ks.length) return '';
  const left = (ST.week[ks[ks.length-1]].items||[]).filter(x => !x.done).length;
  if (left < 3) return '';
  return `<div class="pcard pask"><div class="pc-h">🌿 새 달이에요</div><div class="pc-note">지난달 목표 중 이어서 할 것이 ${left}개 있어요. 이번 달 범위를 조금 줄여 볼까요? 줄이는 건 실패가 아니라 조정이에요.</div>
    <div class="bact"><button class="pbtn pri" onclick="planAsk('edit')">목표 고치기</button><button class="pbtn" onclick="planAsk('keep')">그대로 할게요</button></div></div>`;
}
window.planAsk = function(a) { save('flags', 'ask' + today().slice(0,7), {v:a, t:Date.now()}); if (a === 'edit') GEDIT = true; planRender(true); };
function goalsHtml() {
  const {wk, W} = weekGoals(), L = W.items, dn = L.filter(x => x.done).length;
  const end = addDays(wk, 6);
  let h = `<div class="pcard"><div class="pc-h">🎯 이번 주 목표 <span class="pc-n">${wk.slice(5).replace('-','/')} ~ ${end.slice(5).replace('-','/')} · 어느 요일에 해도 괜찮아요</span></div>`;
  h += L.map(x => `<div class="pg${x.done?' on':''}"><button class="pg-c" onclick="planGoal('toggle','${x.id}')">${x.done?'✓':''}</button><div class="pg-t">${esc(x.tx)}${x.carry?' <span class="pg-carry">이어서</span>':''}</div>${GEDIT?`<button class="pbtn sm" onclick="planGoal('del','${x.id}')">삭제</button>`:''}</div>`).join('') || '<div class="pc-note">목표가 없어요. 아래에서 추가하거나 기본값을 넣어 보세요.</div>';
  if (GEDIT) h += `<div class="sf" style="margin-top:8px"><input id="pg-new" class="pin" style="flex:1" placeholder="예: 정수론 기출 4문항" onkeydown="if(event.key==='Enter')planGoal('add')"><button class="pbtn" onclick="planGoal('add')">추가</button></div><div class="bact"><button class="pbtn" onclick="planGoal('defaults')">이달 기본 목표 넣기</button><button class="pbtn pri" onclick="planGoal('edit')">다 고쳤어요</button></div>`;
  else h += `<div class="bact"><span class="pc-note" style="flex:1;margin:0">${dn ? `이번 주 ${dn}개 했어요 👏` : '하나씩 체크해 보세요'}</span><button class="pbtn sm" onclick="planGoal('edit')">목표 고치기</button></div>`;
  h += `<div class="pc-note">못 한 목표는 다음 주에 '이어서'로 조용히 넘어가요. 기본 목표는 1년 커리큘럼의 그달 계획이에요.</div></div>`;
  return h;
}
// 오늘 고를 거리 2~3개
window.planMem = function(subj) { selSubj(subj, subjBtn(subj)); CUR_VIEW = 'theory'; viewOn('theory'); render(); window.scrollTo({top:0}); };
const MONTH_SUBJ = {1:['현대대수학','확률과 통계'],2:['현대대수학','확률과 통계'],3:['선형대수학','현대대수학'],4:['선형대수학','정수론','해석학'],5:['정수론','이산수학','해석학'],6:['복소해석학','미적분학','해석학'],7:['해석학','미분기하학'],9:['위상수학'],12:['현대대수학','확률과 통계']};
function focusPool() {
  const all = newPool().filter(p => p.subj !== '수학교육론' && p.subj !== '교육학'), f = MONTH_SUBJ[+today().slice(5,7)];
  if (!f) return all;
  const a = all.filter(p => f.includes(p.subj)), b = all.filter(p => !f.includes(p.subj));
  return a.concat(b);
}
function picksHtml() {
  const pool = focusPool(), due = dueItems().filter(x => x.dd <= 0), picks = [];
  if (pool[0]) picks.push(`<div class="pk"><div class="pk-h">📘 새로 풀기</div><div class="pk-t">${esc(pool[0].subj)} › ${esc(pool[0].name)}</div><button class="pbtn" onclick="planSub('${esc(pool[0].subj)}','${pool[0].cat}','${pool[0].sid}','freq')">기출 열기</button></div>`);
  if (due[0]) picks.push(`<div class="pk"><div class="pk-h">🔁 복습 차례</div><div class="pk-t">${esc(due[0].label)} <span class="pi-s">${esc(due[0].subj)}</span></div><button class="pbtn" onclick="planGo('${esc(due[0].k)}')">문항 열기</button></div>`);
  else if (pool[1]) picks.push(`<div class="pk"><div class="pk-h">📘 이것도 좋아요</div><div class="pk-t">${esc(pool[1].subj)} › ${esc(pool[1].name)}</div><button class="pbtn" onclick="planSub('${esc(pool[1].subj)}','${pool[1].cat}','${pool[1].sid}','freq')">기출 열기</button></div>`);
  const m = +today().slice(5,7), d = +today().slice(8,10);
  const mem = (m >= 4 && m <= 11 && d % 2 === 0) ? '교육학' : '수학교육론';
  picks.push(`<div class="pk"><div class="pk-h">🧠 오늘의 암기</div><div class="pk-t">${mem === '교육학' ? '교육학 답안 블록' : '수학교육론 이론'} 한 쪽</div><button class="pbtn" onclick="planMem('${mem}')">이론서 열기</button></div>`);
  return `<div class="pcard"><div class="pc-h">✨ 오늘 뭐 할까요? <span class="pc-n">하나만 골라도 충분해요</span></div><div class="pks">${picks.join('')}</div></div>`;
}
// 쌓인 것 (연속 기록은 넣지 않음)
function growHtml() {
  const wk = weekKey(today()), end = addDays(wk, 6), days = new Set();
  Object.keys(ST.act||{}).forEach(d => { if (d >= wk && d <= end) days.add(d); });
  Object.values(ST.grades||{}).forEach(r => { if (r && r.r && r.d >= wk && r.d <= end) days.add(r.d); });
  const up = Object.values(ST.grades||{}).filter(r => r && r.r === 'o' && r.prev && r.prev.r && r.prev.r !== 'o');
  const upW = up.filter(r => r.d >= wk && r.d <= end).length;
  return `<div class="pcard grow"><div class="pc-h">🌱 쌓인 것</div><div class="d-stats"><div><b>${days.size}일</b><span>이번 주 공부한 날</span></div><div><b>${upW}</b><span>이번 주 ○로 바뀐 문항</span></div><div><b>${up.length}</b><span>지금까지 ○로 바뀐 문항</span></div></div></div>`;
}
function todayHtml() {
  const s = sett(), d = dday();
  const due = dueItems(), late = due.filter(x=>x.dd<0).length, now = due.filter(x=>x.dd===0).length, ud = unitDue().length;
  const all = Object.keys(ST.grades||{}).map(rec).filter(Boolean);
  const o = all.filter(r=>r.r==='o').length, t = all.filter(r=>r.r==='t').length, x = all.filter(r=>r.r==='x').length;
  const a = acc(o,t,x);
  let h = loginBox();
  h += `<div class="pcard dcard">${d===null ? `<div class="d-big">시험일을 입력해 주세요</div><div class="d-row"><input type="date" class="pin" onchange="planSet('exam',this.value)"></div>` :
    `<div class="d-big">${d>0?`D-${d}`:d===0?'D-DAY':`D+${-d}`}</div><div class="d-sub">시험일 ${s.exam.replace(/-/g,'.')} · <a onclick="planTab('set')">바꾸기</a></div>`}
    <div class="d-stats"><div><b>${late+now}</b><span>복습 차례 문항</span></div><div><b>${ud}</b><span>단원 복습</span></div><div><b>${all.length}</b><span>채점한 문항</span></div><div><b>${a===null?'-':a+'%'}</b><span>정답률 (△=절반)</span></div></div></div>`;
  h += monthAsk() + goalsHtml() + picksHtml() + growHtml();
  h += `<details class="pcard pd"${SCHED && SCHED.made === today() ? ' open' : ''}><summary><div class="pc-h" style="margin:0">⏱ 오늘 시간표 만들기 <span class="pc-n">선택 · 시간을 정해 두고 싶은 날만</span></div></summary>
    <div class="sf"><label>시작<input type="time" class="pin" value="${esc(s.start)}" onchange="planSet('start',this.value)"></label>
    <label>공부 시간<input type="number" class="pin" min="0.5" max="16" step="0.5" value="${esc(s.hours)}" onchange="planSet('hours',+this.value)"> 시간</label></div>
    <div class="sf"><label class="ck"><input type="checkbox" ${s.brk?'checked':''} onchange="planSet('brk',this.checked)"> 휴식</label>
    <label>시작<input type="time" class="pin" value="${esc(s.brkStart)}" onchange="planSet('brkStart',this.value)"></label>
    <label>길이<input type="number" class="pin" min="0" max="180" step="10" value="${esc(s.brkLen)}" onchange="planSet('brkLen',+this.value)"> 분</label></div>
    <button class="pbtn pri wide" onclick="planSchedule()">시간표 만들기</button>
    <div class="pc-note">순서: 복습 차례 문항 → 등록 단원 복습 → 빈출 소단원 새로 공부(같은 과목 연속은 피함). 과목 난이도에 따라 블록 길이가 달라요.</div></details>`;
  if (SCHED && SCHED.made === today()) {
    h += `<div class="pcard"><div class="pc-h">오늘 시간표 <span class="pc-n">${mh(hm(s.start))} ~ ${mh(SCHED.end)} · 공부 ${fdur(SCHED.used)}</span></div>` + SCHED.blocks.map(b => {
      const tm = `<div class="bt">${mh(b.start)}<br><span>${fdur(b.end-b.start)}</span></div>`;
      if (b.kind === 'break') return `<div class="blk brk">${tm}<div class="bb"><div class="bh">☕ 휴식</div></div></div>`;
      if (b.kind === 'rev') return `<div class="blk rev">${tm}<div class="bb"><div class="bh">🔁 ${esc(b.subj)} 문항 복습 ${b.items.length}개${b.cont?' (이어서)':''}</div>${b.items.map(it=>itemRow(it, stageTxt(it.r))).join('')}</div></div>`;
      if (b.kind === 'unit') return `<div class="blk unit">${tm}<div class="bb"><div class="bh">📌 단원 복습 — ${esc(b.subj)} · ${esc(b.x.u.name)}${b.cont?' (이어서)':''}</div><div class="pi-x">${IVL[b.x.i]} 복습 · 다 하면 <a onclick="planTab('units')">단원</a> 탭에서 체크</div></div></div>`;
      const p = b.p;
      return `<div class="blk new">${tm}<div class="bb"><div class="bh">📘 ${esc(p.subj)} › ${esc(p.name)}${b.cont?' (이어서)':''}</div>
        <div class="pi-x">기출 ${p.freq}회 출제 · 채점 ${p.graded}/${p.n} · 카드 익힘 ${p.cardOn}/${p.cards}</div>
        <div class="bact"><button class="pbtn" onclick="planSub('${esc(p.subj)}','${p.cat}','${p.sid}','theory')">📚 이론서</button><button class="pbtn" onclick="planSub('${esc(p.subj)}','${p.cat}','${p.sid}','freq')">⭐ 기출</button><button class="pbtn" onclick="planSub('${esc(p.subj)}','${p.cat}','${p.sid}','yq')">🎯 예상</button></div></div></div>`;
    }).join('') + (SCHED.blocks.length ? '' : '<div class="empty">할 일이 없어요</div>') + `</div>`;
  }
  return h;
}
function reviewHtml() {
  const due = dueItems(), ud = unitDue();
  const late = due.filter(x=>x.dd<0), now = due.filter(x=>x.dd===0), soon = due.filter(x=>x.dd>0 && x.dd<=7), later = due.filter(x=>x.dd>7);
  const sec = (t, arr, cls) => arr.length ? `<div class="pcard"><div class="pc-h ${cls||''}">${t} <span class="pc-n">${arr.length}문항</span></div>${arr.map(it => itemRow(it, `${stageTxt(it.r)}${it.dd>0?` · ${it.r.due.slice(5).replace('-','/')} 예정`:''}`)).join('')}</div>` : '';
  let h = `<div class="th-intro">🔁 △·× 로 채점한 문항이 <b>1·3·7·14·30·60일</b> 간격으로 올라와요. 다시 풀고 ○를 누르면 다음 간격으로 넘어가고, 60일 복습까지 ○면 끝나요. × 는 처음(1일)부터, △ 는 같은 간격을 한 번 더 해요. 문항 이름을 누르면 그 문항으로 가요.</div>`;
  h += sec('🔁 복습 차례', late.concat(now)) + sec('앞으로 7일', soon) + sec('그 뒤', later);
  if (ud.length) h += `<div class="pcard"><div class="pc-h">📌 등록 단원 복습 <span class="pc-n">${ud.length}</span></div>${ud.map(x => `<div class="pi"><div class="pi-m"><div class="pi-t">${esc(x.u.name)} <span class="pi-s">${esc(x.u.subj)}</span></div><div class="pi-x">${IVL[x.i]} 복습 차례</div></div><button class="pbtn" onclick="planUnitRv('${x.u.id}',${x.i})">완료</button></div>`).join('')}</div>`;
  if (!due.length && !ud.length) h += `<div class="empty">복습할 문항이 없어요. 문항 카드나 '채점 입력'에서 △·× 를 누르면 여기에 올라와요.</div>`;
  return h;
}
function chip(on, click, label) { return `<button class="cb" style="${on?'background:var(--t1);color:#fff;border-color:var(--t1);font-weight:700':''}" onclick="${String(click).replace(/"/g,'&quot;')}">${label}</button>`; }
function gradeHtml() {
  const U = universe().list, subjs = Object.keys(window.SUBJECTS||{});
  if (!GSUBJ) GSUBJ = subjs[0];
  let h = `<div class="th-intro">✍ 출력해서 푼 문제를 한꺼번에 채점해요. ○ 맞음 · △ 애매함(절반) · × 틀림. 같은 날 같은 버튼을 다시 누르면 취소돼요.</div>`;
  h += `<div class="cat-bar"><div class="cat-inner">${['기출','예상','실전','면접','실연'].map(s=>chip(GSRC===s, `planG('src','${s}')`, s==='실전'?'실전 세트':s==='면접'?'2차 면접':s==='실연'?'수업실연':s)).join('')}</div></div>`;
  let items = [];
  if (GSRC === '면접') {
    const keys = [...new Set(U.filter(x=>x.src==='면접').map(x=>x.year==='예상'?x.set:String(x.year)))].sort((a,b)=>(isNaN(a)-isNaN(b))||String(b).localeCompare(String(a)));
    if (!GSET || !keys.includes(String(GSET))) GSET = keys[0];
    h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${keys.map(k=>chip(String(GSET)===k, `planG('set','${k}')`, esc(k))).join('')}</div></div>`;
    items = U.filter(x => x.src==='면접' && (x.year==='예상'?x.set:String(x.year))===String(GSET));
    h += `<div class="pc-note" style="margin:6px 14px">면접은 문항 카드의 <b>요소별 채점</b>으로 하면 항목별 기록까지 남아요. 여기서는 ○△×만 빠르게 넣어요.</div>`;
  } else if (GSRC === '실연') {
    items = U.filter(x => x.src==='실연');
    h += `<div class="pc-note" style="margin:6px 14px">수업실연은 문제 카드의 <b>조건별 채점</b>으로 하면 조건·태도 기록까지 남아요. 여기서는 ○△×만 빠르게 넣어요.</div>`;
  } else if (GSRC === '실전') {
    const L = window.setsList ? setsList() : []; if (GSET === null) GSET = L[0];
    h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${L.map(n=>chip(GSET===n, `planG('set',${n})`, `${n}회`)).join('')}</div></div>`;
    h += `<div class="cat-bar"><div class="cat-inner">${[['E','교육학'],['A','전공 A'],['B','전공 B']].map(([s,n])=>chip(GSEC===s, `planG('sec','${s}')`, n)).join('')}</div></div>`;
    items = U.filter(x => x.src==='실전' && x.set===GSET && x.sec===GSEC);
  } else {
    h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${subjs.map(s=>chip(GSUBJ===s, `planG('subj','${s}')`, esc(window.SUBJECTS[s].label||s))).join('')}</div></div>`;
    if (GSRC === '기출') {
      const ys = [...new Set(U.filter(x=>x.src==='기출'&&x.subj===GSUBJ).map(x=>x.year))].sort((a,b)=>b-a);
      if (GYEAR === null || !ys.includes(GYEAR)) GYEAR = ys[0];
      h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${ys.map(y=>chip(GYEAR===y, `planG('year',${y})`, `'${String(y).slice(2)}`)).join('')}</div></div>`;
      items = U.filter(x => x.src==='기출' && x.subj===GSUBJ && x.year===GYEAR).sort((a,b)=>String(a.type).localeCompare(String(b.type)) || (parseInt(String(a.id).replace(/^\D*\d{4}[ab]?-?/,''))||0)-(parseInt(String(b.id).replace(/^\D*\d{4}[ab]?-?/,''))||0));
    } else {
      const L = U.filter(x => x.src==='예상' && x.subj===GSUBJ);
      const subs = [...new Map(L.map(x=>[x.cat+'/'+x.sub, x.subName])).entries()];
      if (!GCAT || !subs.some(([k])=>k===GCAT+'/'+GSUB)) { if (subs[0]) [GCAT, GSUB] = subs[0][0].split('/'); }
      h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${subs.map(([k,n])=>chip(k===GCAT+'/'+GSUB, `planG('sub','${k}')`, esc(n))).join('')}</div></div>`;
      items = L.filter(x => x.cat===GCAT && x.sub===GSUB);
    }
  }
  if (GSRC === '면접' || GSRC === '실연') return h + `<div class="pcard"><div class="pc-h">${items.length}문항 · 채점 ${items.filter(x=>rec(x.k)).length}</div>${items.map(it => itemRow(it, '')).join('')}</div>`;
  const tp = items.reduce((a,x)=>a+x.pts,0);
  const sc = items.reduce((a,x)=>{ const r = rec(x.k); return a + (r ? (r.r==='o' ? x.pts : r.r==='t' ? x.pts/2 : 0) : 0); }, 0);
  const gd = items.filter(x=>rec(x.k)).length;
  h += `<div class="pcard"><div class="pc-h">${items.length}문항 · 채점 ${gd} <span class="pc-n">점수 ${sc}/${tp}점 (△=절반)</span></div>${items.map(it => itemRow(it, `${esc(it.kind)} · ${it.pts}점${it.subName&&GSRC!=='예상'?'':''}`)).join('') || '<div class="empty">문항이 없어요</div>'}</div>`;
  return h;
}
function progHtml() {
  let h = `<div class="th-intro">📊 과목마다 기출 채점·정답률과 이론서 개념카드 익힘을 보여요. 소단원은 기출 빈도순이고, 누르면 그 소단원 기출로 가요. 정답률 색: <span class="ac a1">80%↑</span> <span class="ac a2">50~79%</span> <span class="ac a3">50% 미만</span></div>`;
  const U = universe().list;
  // 실전 세트 점수
  const L = window.setsList ? setsList() : [];
  if (L.length) {
    h += `<div class="pcard"><div class="pc-h">📝 실전 세트 점수 <span class="pc-n">○ 만점 · △ 절반</span></div><table class="ptab"><tr><th>회</th><th>교육학 /20</th><th>전공 A /40</th><th>전공 B /40</th></tr>${L.map(n => `<tr><td>${n}회</td>${['E','A','B'].map(sec => { const it = U.filter(x=>x.src==='실전'&&x.set===n&&x.sec===sec), g = it.filter(x=>rec(x.k)); if (!g.length) return '<td class="mut">-</td>'; const s = it.reduce((a,x)=>{ const r = rec(x.k); return a + (r ? (r.r==='o'?x.pts:r.r==='t'?x.pts/2:0) : 0); },0); return `<td>${s}${g.length<it.length?` <span class="mut">(${g.length}/${it.length})</span>`:''}</td>`; }).join('')}</tr>`).join('')}</table></div>`;
  }
  const IV = U.filter(x=>x.src==='면접');
  if (IV.length) {
    const g = IV.filter(x=>rec(x.k)), o = g.filter(x=>rec(x.k).r==='o').length, t = g.filter(x=>rec(x.k).r==='t').length, x = g.length - o - t, a = acc(o,t,x);
    const byT = {}; IV.forEach(z => { const b = byT[z.subName] = byT[z.subName] || {n:0,o:0,t:0,x:0}; b.n++; const r = rec(z.k); if (r) b[r.r]++; });
    h += `<details class="pcard pd"><summary><div class="pd-h"><b>🎤 2차 면접</b><span class="ac ${a===null?'':a>=80?'a1':a>=50?'a2':'a3'}">${a===null?'-':a+'%'}</span></div><div class="pbar"><i style="width:${Math.round(g.length/IV.length*100)}%"></i></div><div class="pd-s">연습·채점 ${g.length}/${IV.length}</div></summary>
      <table class="ptab"><tr><th>주제</th><th>문항</th><th>채점</th><th>정답률</th></tr>${Object.entries(byT).sort((p,q)=>q[1].n-p[1].n).map(([k,b])=>{ const ra = acc(b.o,b.t,b.x); return `<tr style="cursor:default"><td class="tl">${esc(k)}</td><td>${b.n}</td><td>${b.o+b.t+b.x}</td><td><span class="ac ${ra===null?'':ra>=80?'a1':ra>=50?'a2':'a3'}">${ra===null?'-':ra+'%'}</span></td></tr>`; }).join('')}</table></details>`;
  }
  const DM = U.filter(x=>x.src==='실연');
  if (DM.length) {
    const g = DM.filter(x=>rec(x.k)), o = g.filter(x=>rec(x.k).r==='o').length, t = g.filter(x=>rec(x.k).r==='t').length, x = g.length - o - t, a = acc(o,t,x);
    const byA = {}; DM.forEach(z => { const k = (z.subName||'').replace(/\(.*\)| →.*/g,'').trim(); const b = byA[k] = byA[k] || {n:0,o:0,t:0,x:0}; b.n++; const r = rec(z.k); if (r) b[r.r]++; });
    h += `<details class="pcard pd"><summary><div class="pd-h"><b>🧑‍🏫 수업실연</b><span class="ac ${a===null?'':a>=80?'a1':a>=50?'a2':'a3'}">${a===null?'-':a+'%'}</span></div><div class="pbar"><i style="width:${Math.round(g.length/DM.length*100)}%"></i></div><div class="pd-s">연습·채점 ${g.length}/${DM.length}</div></summary>
      <table class="ptab"><tr><th>영역</th><th>문제</th><th>채점</th><th>정답률</th></tr>${Object.entries(byA).sort((p,q)=>q[1].n-p[1].n).map(([k,b])=>{ const ra = acc(b.o,b.t,b.x); return `<tr style="cursor:default"><td class="tl">${esc(k)}</td><td>${b.n}</td><td>${b.o+b.t+b.x}</td><td><span class="ac ${ra===null?'':ra>=80?'a1':ra>=50?'a2':'a3'}">${ra===null?'-':ra+'%'}</span></td></tr>`; }).join('')}</table></details>`;
  }
  Object.keys(window.SUBJECTS||{}).forEach(subj => {
    const rows = subRows(subj).sort((a,b) => b.freq - a.freq);
    const n = rows.reduce((a,r)=>a+r.n,0), g = rows.reduce((a,r)=>a+r.graded,0), o = rows.reduce((a,r)=>a+r.ok,0), t = rows.reduce((a,r)=>a+r.half,0), x = rows.reduce((a,r)=>a+r.bad,0);
    const c = rows.reduce((a,r)=>a+r.cards,0), co = rows.reduce((a,r)=>a+r.cardOn,0);
    const yq = U.filter(z=>z.src==='예상'&&z.subj===subj), yg = yq.filter(z=>rec(z.k)).length;
    const a = acc(o,t,x), cls = a===null?'':a>=80?'a1':a>=50?'a2':'a3';
    h += `<details class="pcard pd"><summary><div class="pd-h"><b>${esc(subj)}</b><span class="ac ${cls}">${a===null?'-':a+'%'}</span></div>
      <div class="pbar"><i style="width:${n?Math.round(g/n*100):0}%"></i></div>
      <div class="pd-s">기출 채점 ${g}/${n} · 예상 ${yg}/${yq.length} · 카드 익힘 ${co}/${c}</div></summary>
      <table class="ptab"><tr><th>소단원</th><th>빈도</th><th>채점</th><th>정답률</th><th>카드</th></tr>${rows.map(r => { const ra = acc(r.ok,r.half,r.bad); return `<tr onclick="planSub('${esc(subj)}','${r.cat}','${r.sid}','freq')"><td class="tl">${esc(r.name)}</td><td>${r.freq}</td><td>${r.graded}/${r.n}</td><td><span class="ac ${ra===null?'':ra>=80?'a1':ra>=50?'a2':'a3'}">${ra===null?'-':ra+'%'}</span></td><td>${r.cardOn}/${r.cards}</td></tr>`; }).join('')}</table></details>`;
  });
  return h;
}
function unitsHtml() {
  const subjs = Object.keys(window.SUBJECTS||{});
  let h = `<div class="th-intro">📌 앱 밖에서 공부한 단원(강의, 교재 등)을 등록하면 1·3·7·14·30·60일 복습 체크가 생기고, 때가 되면 '오늘'·'복습'에 올라와요.</div>`;
  h += `<div class="pcard"><div class="pc-h">단원 추가</div><div class="sf"><select id="pu-subj" class="pin">${subjs.map(s=>`<option>${esc(s)}</option>`).join('')}</select><input type="date" id="pu-date" class="pin" value="${today()}"></div>
    <div class="sf"><input id="pu-name" class="pin" style="flex:1" placeholder="예: 실베스터 정리, 교육과정 재구성"></div><button class="pbtn pri wide" onclick="planUnitAdd()">추가</button></div>`;
  const L = unitList();
  h += L.length ? `<div class="pcard">${L.map(u => `<div class="ui"><div class="ui-h"><b>${esc(u.name)}</b> <span class="pi-s">${esc(u.subj)} · ${u.date.slice(5).replace('-','/')} 공부</span><button class="pbtn sm" onclick="planUnitDel('${u.id}')">삭제</button></div>
    <div class="ui-r">${IV.map((iv,i) => { const due = addDays(u.date, iv), on = (u.rv||[])[i], st = on ? 'on' : due < today() ? 'late' : due === today() ? 'now' : ''; return `<button class="uv ${st}" onclick="planUnitRv('${u.id}',${i})">${IVL[i]}<span>${due.slice(5).replace('-','/')}</span></button>`; }).join('')}</div></div>`).join('')}</div>` : '<div class="empty">등록한 단원이 없어요</div>';
  return h;
}
function setHtml() {
  const s = sett();
  let h = `<div class="pcard"><div class="pc-h">👤 로그인</div>${USER ? `<div class="pc-note">${esc(USER.email)} 로 로그인됨 — 기록이 Firebase에 저장되고 다른 기기와 맞춰져요.</div><button class="pbtn" onclick="planLogout()">로그아웃</button>` : `<div class="pc-note">로그인하지 않으면 이 기기(이 브라우저)에만 저장돼요. 로그인하면 지금까지 이 기기에 저장한 기록도 함께 올라가요.</div><button class="pbtn pri" onclick="planLogin()">구글로 로그인</button>`}</div>`;
  h += `<div class="pcard"><div class="pc-h">📅 시험일 (D-day)</div><div class="sf"><input type="date" class="pin" value="${esc(s.exam)}" onchange="planSet('exam',this.value)"></div><div class="pc-note">입력하면 화면 위에 D-day가 표시돼요.</div></div>`;
  h += `<div class="pcard"><div class="pc-h">⬇ 기록 내보내기</div><div class="pc-note">채점 기록을 엑셀에서 열 수 있는 CSV 파일로 받아요.</div><button class="pbtn" onclick="planCSV()">CSV 받기</button></div>`;
  return h;
}
window.planCSV = function() {
  const U = universe().by, rows = [['구분','과목','문항','소단원','결과','채점일','다음 복습','복습 단계','채점 횟수']];
  Object.keys(ST.grades||{}).forEach(k => { const r = rec(k); if (!r) return; const it = U[k] || {src:'', subj:'', label:k, subName:''};
    rows.push([it.src, it.subj, it.label, it.subName, {o:'○',t:'△',x:'×'}[r.r], r.d, r.w ? r.due : '', r.w ? `${r.s+1}차` : '끝', r.n||1]); });
  const csv = '\ufeff' + rows.map(r => r.map(v => `"${String(v==null?'':v).replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'})); a.download = `채점기록_${today()}.csv`; a.click();
};
function contentHtml() { return ({today:todayHtml, review:reviewHtml, grade:gradeHtml, prog:progHtml, units:unitsHtml, set:setHtml}[PT] || todayHtml)(); }
window.planRender = function(keepScroll) {
  const y = window.scrollY;
  document.getElementById('nav-area').innerHTML = navHtml();
  document.getElementById('content-area').innerHTML = contentHtml();
  updDday();
  if (keepScroll) window.scrollTo(0, y);
  setTimeout(() => renderMath(document.getElementById('content-area')), 50);
};

// ── 기존 화면과 연결: 과목 탭 맨 앞에 '학습 관리' ──
const _sel = window.selSubj, _render = window.render, _rc = window.renderContent, _print = window.printSheet;
window.selSubj = function(key, btn) {
  if (key !== KEY) return _sel(key, btn);
  CUR_SUBJ = KEY;
  const vb = document.querySelector('.view-bar'); if (vb) vb.style.display = 'none';
  document.querySelectorAll('.subj-btn').forEach(b=>b.classList.remove('on'));
  if (btn) btn.classList.add('on');
  document.getElementById('hdr-cnt').textContent = '채점 · 복습 · 시간표 · 진도';
  planRender();
};
window.render = function() { if (CUR_SUBJ === KEY) return planRender(true); return _render(); };
window.renderContent = function() { if (CUR_SUBJ === KEY) { document.getElementById('content-area').innerHTML = contentHtml(); return; } return _rc(); };
window.printSheet = function(mode) { if (CUR_SUBJ === KEY) return; return _print(mode); };
document.addEventListener('DOMContentLoaded', () => {
  const row = document.querySelector('.hdr-row');
  if (row && !document.getElementById('dday')) row.querySelector('.hdr-cnt').insertAdjacentHTML('afterend', '<span class="dday" id="dday"></span>');
  const tabs = document.getElementById('subj-tabs');
  if (tabs) { tabs.insertAdjacentHTML('afterbegin', `<button class="subj-btn" onclick="selSubj('${KEY}',this)">📅 학습 관리</button>`); selSubj(KEY, tabs.firstElementChild); }
  updDday();
  fbInit();
});
const css = document.createElement('style');
css.textContent = `
.dday{font-family:'DM Mono',monospace;font-size:12px;font-weight:700;color:#fff;background:#b3261e;border-radius:10px;padding:2px 8px;margin-left:6px;white-space:nowrap}
.plan-tabs{display:flex;gap:4px;padding:8px 10px 0;overflow-x:auto;scrollbar-width:none}
.plan-tab{flex:0 0 auto;padding:7px 11px;border:1px solid var(--b2);border-radius:16px;background:var(--s1);font-family:inherit;font-size:12.5px;font-weight:600;color:var(--t2);cursor:pointer}
.plan-tab.on{background:var(--t1);color:#fff;border-color:var(--t1)}
.plan-sync{margin:6px 14px 0;font-size:11px;color:var(--t3)}.plan-sync.s-ok{color:#1a6b40}.plan-sync.s-err{color:#b3261e}.plan-sync.s-sync{color:#8a5a00}
.plan-login{margin:10px 14px 0;padding:10px 12px;border:1px solid #c9d8ef;background:#f1f5fb;border-radius:10px;font-size:12.5px;line-height:1.7;color:#2a4f80}
.plan-login .pbtn{display:block;margin-top:8px}
.pcard{margin:10px 14px;padding:12px 13px;border:1px solid var(--b1);border-radius:12px;background:#fff}
.pc-h{font-size:14px;font-weight:700;margin-bottom:8px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.pc-h.late{color:#b3261e}
.pc-n{font-size:11px;font-weight:500;color:var(--t3)}
.pc-note{font-size:11.5px;color:var(--t2);line-height:1.7;margin:6px 0}
.dcard{text-align:center;background:linear-gradient(135deg,#2b2b2b,#4a3a2a);color:#fff;border:none}
.d-big{font-family:'DM Mono',monospace;font-size:34px;font-weight:700;letter-spacing:1px}
.d-sub{font-size:12px;opacity:.85;margin-top:2px}.d-sub a{color:#ffd28a;text-decoration:underline;cursor:pointer}
.d-row{margin-top:8px}
.d-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px}
.grow .d-stats{grid-template-columns:repeat(3,1fr);margin-top:2px}.grow .d-stats b{color:#1a6b40}
.pg{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px dashed var(--b1)}.pg:last-of-type{border-bottom:none}
.pg-c{flex:0 0 24px;height:24px;border:1.5px solid var(--b2);border-radius:7px;background:#fff;color:#fff;font-weight:700;cursor:pointer;font-size:14px;line-height:1}
.pg.on .pg-c{background:#1a6b40;border-color:#1a6b40}.pg.on .pg-t{color:var(--t3)}
.pg-t{flex:1;font-size:13px;line-height:1.55}.pg-carry{font-size:10.5px;color:var(--t3);background:var(--s1);border-radius:8px;padding:0 6px;margin-left:4px}
.pks{display:flex;flex-direction:column;gap:8px}.pk{border:1px solid var(--b1);border-radius:10px;padding:9px 11px;background:var(--s1)}
.pk-h{font-size:11.5px;font-weight:700;color:var(--t2)}.pk-t{font-size:13.5px;font-weight:600;margin:2px 0 6px}
.pask{border-color:#cfe3d5;background:#f3f9f5}
.d-stats div{background:rgba(255,255,255,.1);border-radius:9px;padding:7px 4px}
.d-stats b{display:block;font-size:17px;font-family:'DM Mono',monospace}.d-stats span{font-size:10px;opacity:.85;line-height:1.3;display:block}
.sf{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;font-size:12.5px;color:var(--t2)}
.sf label{display:flex;align-items:center;gap:5px}.sf .ck input{accent-color:var(--t1)}
.pin{padding:6px 8px;border:1px solid var(--b2);border-radius:8px;font-family:inherit;font-size:13px;background:#fff;color:var(--t1)}
.sf input[type=number]{width:64px}
.pbtn{padding:7px 12px;border-radius:9px;border:1px solid var(--b2);background:var(--s1);font-family:inherit;font-size:12.5px;font-weight:600;color:var(--t1);cursor:pointer}
.pbtn.pri{background:var(--t1);color:#fff;border-color:var(--t1)}.pbtn.wide{width:100%}.pbtn.sm{padding:3px 8px;font-size:11px;margin-left:auto}
.blk{display:flex;gap:10px;padding:9px 0;border-top:1px solid var(--b1)}.blk:first-of-type{border-top:none}
.bt{flex:0 0 48px;font-family:'DM Mono',monospace;font-size:13px;font-weight:700;color:var(--t1);text-align:right}.bt span{font-size:10px;color:var(--t3);font-weight:500}
.bb{flex:1;min-width:0;border-left:3px solid #999;padding-left:9px}
.blk.rev .bb{border-color:#b85c00}.blk.new .bb{border-color:#1a4a9f}.blk.unit .bb{border-color:#6a3d9a}.blk.brk .bb{border-color:#bbb}
.bh{font-size:13px;font-weight:700;margin-bottom:3px}.late{font-size:10px;color:#fff;background:#b3261e;border-radius:6px;padding:1px 5px;font-weight:600}
.bact{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}.bact .pbtn{padding:4px 9px;font-size:11.5px}
.pi{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px dashed var(--b1)}.pi:first-of-type{border-top:none}
.pi-m{flex:1;min-width:0;cursor:pointer}
.pi-t{font-size:12.5px;font-weight:600;color:var(--t1)}.pi-s{font-size:11px;font-weight:500;color:var(--t3)}
.pi-x{font-size:11px;color:var(--t2);margin-top:2px;line-height:1.5}.pi-x a{color:#1a4a9f;text-decoration:underline;cursor:pointer}
.gbar{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:6px}
.pi .gbar{margin-top:0;flex:0 0 auto;max-width:52%;justify-content:flex-end}
.gb{width:30px;height:28px;border-radius:8px;border:1px solid var(--b2);background:#fff;font-size:15px;font-weight:700;color:var(--t3);cursor:pointer;line-height:1;padding:0}
.gb.g-o.on{background:#1a6b40;border-color:#1a6b40;color:#fff}.gb.g-t.on{background:#c98a00;border-color:#c98a00;color:#fff}.gb.g-x.on{background:#b3261e;border-color:#b3261e;color:#fff}
.gst{font-size:10.5px;color:var(--t3);margin-left:2px;white-space:nowrap}.gst.due{color:#b3261e;font-weight:700}
.cchk{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:6px;border:1.5px solid var(--b2);font-size:12px;font-weight:700;color:transparent;flex:0 0 auto;cursor:pointer;background:#fff}
.cchk.on{background:#1a6b40;border-color:#1a6b40;color:#fff}
.ptab{width:100%;border-collapse:collapse;font-size:12px;margin-top:6px}.ptab th{font-size:10.5px;color:var(--t3);font-weight:600;padding:4px 3px;border-bottom:1px solid var(--b1)}
.ptab td{padding:6px 3px;border-bottom:1px solid var(--b1);text-align:center}.ptab td.tl{text-align:left}.ptab tr{cursor:pointer}.mut{color:var(--t3);font-size:10.5px}
.ac{font-size:11px;font-weight:700;border-radius:6px;padding:1px 6px;background:var(--s1);color:var(--t3)}.ac.a1{background:#e4f3ea;color:#1a6b40}.ac.a2{background:#fff1d6;color:#8a5a00}.ac.a3{background:#fde8ec;color:#b3261e}
details.pd>summary{list-style:none;cursor:pointer}details.pd>summary::-webkit-details-marker{display:none}
.pd-h{display:flex;justify-content:space-between;align-items:center;font-size:14px}
.pbar{height:6px;border-radius:3px;background:var(--s1);margin:7px 0 5px;overflow:hidden}.pbar i{display:block;height:100%;background:#1a4a9f}
.pd-s{font-size:11px;color:var(--t2)}
.ui{padding:9px 0;border-top:1px dashed var(--b1)}.ui:first-child{border-top:none}.ui-h{display:flex;align-items:center;gap:6px;font-size:13px;flex-wrap:wrap}
.ui-r{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:6px}
.uv{padding:5px 0;border-radius:8px;border:1px solid var(--b2);background:#fff;font-family:inherit;font-size:11px;font-weight:700;color:var(--t2);cursor:pointer;display:flex;flex-direction:column;align-items:center}
.uv span{font-size:9.5px;font-weight:500;color:var(--t3)}.uv.on{background:#1a6b40;color:#fff;border-color:#1a6b40}.uv.on span{color:#d8f0e0}
.uv.late{border-color:#b3261e;color:#b3261e}.uv.now{border-color:#c98a00;color:#8a5a00}
@media print{.gbar,.cchk{display:none!important}}
`;
document.head.appendChild(css);
})();

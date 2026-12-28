// 🎤 면접 탭 — 평가원 지역(대전·충남·세종) 중등 교과 기출·예상, 타이머(구상→답변), 요소별 자기 채점, 답변 틀(패턴), 학습 관리 연동
(function(){
const KEY = '__ivw';
const KINDS = ['구상1','구상2','구상3','즉답'];
const KN = {'구상1':'구상형 1','구상2':'구상형 2','구상3':'구상형 3','즉답':'즉답형'};
const MK = [['ok','적절',2],['weak','근거 부족',1],['miss','누락',0]];
let VT = 'year', FY = null, FK = null, FT = null, FO = null, FL = null, FW = [], FG = null, SETSEL = null;
const LVS = ['기본','심화','고난도'];
const KW = [
  ['교권·교육활동보호', /교권|교육활동|민원|아동학대로 신고|침해|분리 조치|물리적|항의/],
  ['기초학력·맞춤교육', /기초|학력|흥미가 없|따라오지|따라가기|부진|학습지원|맞춤|수준 차이|문해력|보충|최소 성취/],
  ['AI·디지털', /AI|인공지능|디지털|스마트폰|스마트기기|SNS|온라인|에듀테크|코스웨어|사이버|유튜브|게임|대화방|촬영/],
  ['마음건강·위기', /자해|우울|자살|죽고|위기|마음|정서|불안|분노|Wee|무기력|외로/],
  ['민주시민·인권', /민주|토론|인권|자치|규칙|규정|학생회|선거|정치|헌법|시민/],
  ['학부모 협력', /보호자|학부모|가정/],
  ['특수·통합·다문화', /장애|특수|통합 학급|다문화|이주|경계선|외국|중도 입국/],
  ['학교폭력·생활교육', /폭력|따돌림|괴롭|갈등|회복적|생활교육|싸움|도난|욕설/],
  ['진로·고교학점제', /진로|고교학점제|선택 교육과정|과목 선택|공동 교육과정|진학|장래|꿈/],
  ['평가·기록', /평가|채점|시험|성적|생활기록부|수행/],
  ['수업·교육과정', /수업|교육과정|모둠|협동|프로젝트|질문/],
  ['동료·학교문화', /동료|학습공동체|조직|업무|연수|협의회|부장|신규 교사|초임/],
  ['교직관·교사역량', /교사관|교직관|교육관|자질|역량|교사상|전문성|교직/]
];
const _kwc = {};
function kwOf(q) { if (_kwc[q.id]) return _kwc[q.id]; const t = q.text+' '+q.ask+' '+q.topic; const r = new Set(q.kw||[]); KW.forEach(([k,re]) => { if (re.test(t)) r.add(k); }); return _kwc[q.id] = KW.map(x=>x[0]).filter(k=>r.has(k)); }
function lvOf(q) { if (q.lv) return q.lv; const sc = q.items.length + (q.kind==='구상3'?1:0) + (q.subs?1:0); return sc <= 3 ? '기본' : sc === 4 ? '심화' : '고난도'; }
const passLW = q => (FL===null||lvOf(q)===FL) && (!FW.length||FW.some(k=>kwOf(q).includes(k)));
const passY = q => q.year !== '예상' && (FO===null||org(q)===FO) && (FY===null||q.year===FY) && (FK===null||q.kind===FK) && passLW(q);
const passQ = q => q.year === '예상' && (FG===null||(FG==='pol'?!!q.pol:!q.pol)) && (FK===null||q.kind===FK) && passLW(q);
const ORG = {'':'중등 교과', '초등':'초등→고등', '비교과':'비교과→고등', '자체':'자체 출제→고등'};
const org = q => q.origin || '';
const L = () => window.IVW || [];
const byId = id => L().find(q => q.id === id);
const years = (all) => [...new Set(L().filter(q => q.year !== '예상' && (all || !q.origin)).map(q => q.year))].sort((a,b) => b-a);
const topics = () => [...new Set(L().map(q => q.topic))];
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
const store = () => window.planStore || {get:(s,k)=>lsGet('ivw_'+s+'_'+k,null), set:(s,k,v)=>lsSet('ivw_'+s+'_'+k,v)};
const TM = () => Object.assign({prep:10, ans:10, one_prep:3, one_ans:2.5}, lsGet('ivw_time', {}));
function label(q) { return q.year === '예상' ? `${q.set} ${KN[q.kind]}` : `${q.year} ${q.origin ? (q.region||ORG[q.origin])+' ' : ''}${KN[q.kind]}`; }

// ── 요소별 채점 ──
function marks(id) { const r = store().get('ivw', id); return (r && r.m) || {}; }
function scoreOf(q, m) { const n = q.items.length, s = q.items.reduce((a,_,i) => a + ({ok:2,weak:1,miss:0}[m[i]] ?? 0), 0); return {s, max:n*2, done: q.items.filter((_,i)=>m[i]).length, ok: q.items.filter((_,i)=>m[i]==='ok').length, weak: q.items.filter((_,i)=>m[i]==='weak').length, miss: q.items.filter((_,i)=>m[i]==='miss').length}; }
window.ivwMark = function(id, i, v) {
  const q = byId(id), r = store().get('ivw', id) || {}, m = Object.assign({}, r.m || {});
  m[i] = m[i] === v ? undefined : v; if (m[i] === undefined) delete m[i];
  const sc = scoreOf(q, m);
  let hist = (r.h || []).slice();
  const _d = new Date(), td = _d.getFullYear()+'-'+String(_d.getMonth()+1).padStart(2,'0')+'-'+String(_d.getDate()).padStart(2,'0');
  if (sc.done === q.items.length) { hist = hist.filter(h => h.d !== td); hist.push({d:td, s:sc.s, max:sc.max}); hist = hist.slice(-10); }
  store().set('ivw', id, {m, h:hist, t:Date.now()});
  const el = document.getElementById('ivg-'+id); if (el) el.outerHTML = gradeBox(q);
};
window.ivwSetMarks = function(id, m) { const q = byId(id), r = store().get('ivw', id) || {}; store().set('ivw', id, {m, h:r.h||[], t:Date.now()}); const sc = scoreOf(q, m); if (sc.done === q.items.length) { const _d = new Date(), td = _d.getFullYear()+'-'+String(_d.getMonth()+1).padStart(2,'0')+'-'+String(_d.getDate()).padStart(2,'0'); let hist = (r.h||[]).filter(h => h.d !== td); hist.push({d:td, s:sc.s, max:sc.max}); store().set('ivw', id, {m, h:hist.slice(-10), t:Date.now()}); } const el = document.getElementById('ivg-'+id); if (el) el.outerHTML = gradeBox(q); };
window.ivwReset = function(id) { const r = store().get('ivw', id) || {}; store().set('ivw', id, {m:{}, h:r.h||[], t:Date.now()}); const q = byId(id), el = document.getElementById('ivg-'+id); if (el) el.outerHTML = gradeBox(q); };
window.ivwApply = function(id) {
  const q = byId(id), sc = scoreOf(q, marks(id));
  if (sc.done < q.items.length) { alert('모든 항목을 채점한 뒤 눌러 주세요'); return; }
  const g = sc.miss ? 'x' : sc.weak ? 't' : 'o';
  if (window.planGrade) planGrade('면접|'+id, g);
};
function gradeBox(q) {
  const m = marks(q.id), sc = scoreOf(q, m), r = store().get('ivw', q.id) || {}, h = r.h || [];
  const bar = q.items.map((_,i) => `<i class="ivb ${m[i]||''}"></i>`).join('');
  const head = sc.done === q.items.length
    ? `요구한 ${q.items.length}가지 중 <b>${sc.ok}가지</b>를 잘 말했어요 <span class="ivs">${sc.s}/${sc.max}점</span>`
    : `요구 항목 ${q.items.length}개 — 말한 대로 하나씩 채점해 보세요 <span class="ivs">${sc.done}/${q.items.length}</span>`;
  return `<div class="ivg" id="ivg-${q.id}">
    <div class="ivg-h">🎯 요소별 채점</div>
    <div class="ivg-t">${head}</div><div class="ivbar">${bar}</div>
    <div class="ivlg"><span class="ok">적절 ${sc.ok}</span><span class="weak">근거 부족 ${sc.weak}</span><span class="miss">누락 ${sc.miss}</span></div>
    ${q.items.map((it,i) => `<div class="ivi"><div class="ivi-n"><b>${i+1}</b> ${esc(it.n)}<div class="ivi-c">✔ ${esc(it.ck)}</div>${window.ivwAiWhy ? ivwAiWhy(q.id,i) : ''}</div>
      <div class="ivi-b">${MK.map(([k,t]) => `<button class="ivm ${k}${m[i]===k?' on':''}" onclick="event.stopPropagation();ivwMark('${q.id}',${i},'${k}')">${t}</button>`).join('')}</div></div>`).join('')}
    <div class="ivg-f"><button class="pbtn sm0" onclick="ivwReset('${q.id}')">↺ 다시 답하고 채점</button><button class="pbtn pri sm0" onclick="ivwApply('${q.id}')">이 결과로 ○△× 기록</button></div>
    ${h.length ? `<div class="ivh">지난 기록: ${h.map(x => `${x.d.slice(5).replace('-','/')} <b>${x.s}/${x.max}</b>`).join(' → ')}</div>` : ''}
    <div class="ivg-n">적절 = 요구한 것을 제시문 근거와 함께 구체적으로 말함 · 근거 부족 = 말했지만 근거나 구체성이 약함 · 누락 = 말하지 않음. 모두 적절이면 ○, 누락이 있으면 ×, 그 밖은 △로 기록돼요.</div>
  </div>`;
}

// ── 타이머 ──
let TIMER = null;  // {mode:'one'|'set', id|set, phase:'prep'|'ans'|'end', left, run, t0}
function tleft() { if (!TIMER) return 0; return TIMER.run ? Math.max(0, TIMER.left - (Date.now()-TIMER.t0)/1000) : TIMER.left; }
function tfmt(s) { s = Math.ceil(s); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function tdraw() {
  const el = document.getElementById('iv-time'); if (!el || !TIMER) return;
  const l = tleft();
  el.textContent = TIMER.phase === 'end' ? '끝' : tfmt(l);
  el.className = 'iv-time' + (l <= 30 && TIMER.phase !== 'end' ? ' low' : '');
  const b = document.getElementById('iv-tbtn'); if (b) b.textContent = TIMER.run ? '일시정지' : '계속';
  if (TIMER.run && l <= 0) { TIMER.run = false; TIMER.left = 0; if (TIMER.phase === 'prep') { try { navigator.vibrate && navigator.vibrate(300); } catch(e){} ivwNext(); } else { TIMER.phase = 'end'; if (window.ivwVoicePhase) ivwVoicePhase(TIMER.mode, TIMER.ref, 'end'); ivwRender(); } }
}
setInterval(() => { if (TIMER && TIMER.run) tdraw(); }, 500);
window.ivwStart = function(mode, ref) {
  const t = TM();
  TIMER = {mode, ref, phase:'prep', left: (mode==='set' ? t.prep : t.one_prep)*60, run:true, t0:Date.now()};
  if (mode === 'set') { VT = 'set'; SETSEL = ref; }
  ivwRender(); window.scrollTo({top:0});
};
window.ivwToggle = function() { if (!TIMER) return; if (TIMER.run) { TIMER.left = tleft(); TIMER.run = false; } else if (TIMER.left > 0) { TIMER.t0 = Date.now(); TIMER.run = true; } tdraw(); };
window.ivwNext = function() {
  if (!TIMER) return; const t = TM();
  if (TIMER.phase === 'prep') { TIMER.phase = 'ans'; TIMER.left = (TIMER.mode==='set' ? t.ans : t.one_ans)*60; TIMER.run = true; TIMER.t0 = Date.now(); }
  else { TIMER.phase = 'end'; TIMER.run = false; TIMER.left = 0; }
  if (window.ivwVoicePhase) ivwVoicePhase(TIMER.mode, TIMER.ref, TIMER.phase);
  ivwRender(); window.scrollTo({top:0});
};
window.ivwStop = function() { if (window.ivwVoicePhase && TIMER) ivwVoicePhase(TIMER.mode, TIMER.ref, 'end'); TIMER = null; ivwRender(); };
window.ivwTime = function(k, v) { const t = TM(); t[k] = Math.max(0.5, +v || t[k]); lsSet('ivw_time', t); };
function timerBar() {
  if (!TIMER) return '';
  const ph = {prep:'구상 시간', ans:'답변 시간', end:'끝 — 요소별로 채점하세요'}[TIMER.phase];
  const what = TIMER.mode === 'set' ? setName(TIMER.ref) : label(byId(TIMER.ref));
  return `<div class="iv-tbar ${TIMER.phase}"><div><div class="iv-ph">${esc(what)} · ${ph}</div><span class="iv-time" id="iv-time">--:--</span></div>
    <div class="iv-tb">${TIMER.phase!=='end'?`<button class="pbtn" id="iv-tbtn" onclick="ivwToggle()">일시정지</button><button class="pbtn pri" onclick="ivwNext()">${TIMER.phase==='prep'?'평가실 입장 ▶':'답변 끝 ■'}</button>`:''}<button class="pbtn" onclick="ivwStop()">닫기</button></div></div>`;
}

// ── 카드 ──
function qCard(q, opt) {
  opt = opt || {};
  const inSet = opt.inSet, phase = TIMER && TIMER.mode==='set' && TIMER.ref===SETSEL ? TIMER.phase : null;
  const oneT = TIMER && TIMER.mode==='one' && TIMER.ref===q.id ? TIMER.phase : null;
  const ph = phase || oneT;
  const hideSubs = q.kind === '즉답' && ph === 'prep';   // 실제처럼: 즉답형 질문지는 평가실에서
  const showGrade = !inSet || phase === 'end' || !phase;
  const hideHelp = ph === 'prep' || ph === 'ans';   // 연습 중에는 답변 틀·예시를 가림
  const memoK = 'ivw_memo_'+q.id;
  const f = (window.IVW_FRAMES||{})[q.frame] || {};
  return `<div class="card iv-card${opt.open?' open':''}" id="c-${q.id}" style="border-left-color:${q.kind==='즉답'?'#6a3d9a':'#1a4a9f'}">
  <div class="card-head" onclick="toggleCard('${q.id}')"><div class="card-meta"><div class="tags">
    <span class="tag ${q.year==='예상'?'t-yq':'t-yr'}">${q.year==='예상'?'🎯 '+esc(q.set):q.year}</span>
    ${q.origin?`<span class="tag t-new">${esc(q.region||ORG[q.origin])}</span>`:''}<span class="tag ${q.kind==='즉답'?'t-b':'t-a'}">${KN[q.kind]}</span><span class="tag">${esc(q.topic)}</span><span class="tag iv-lv ${lvOf(q)}">${lvOf(q)}</span><span class="tag t-pts">요구 ${q.items.length}</span></div>
    <div class="card-title">${esc(q.ask.replace(/^\[즉답형 질문지\]\s*/,''))}</div>${window.gradeBar ? gradeBar('면접|'+q.id) : ''}</div>
    <div class="chev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></div></div>
  <div class="card-body">
    <div class="prob-box"><div class="box-lbl">제시문</div><div class="prob-text">${esc(q.text)}</div></div>
    ${q.basis ? `<details class="iv-basis"><summary>📌 출제 근거 (2026 정책·법령)</summary><ul>${q.basis.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></details>` : ''}
    <div class="iv-kws">${kwOf(q).map(k=>`<span>#${esc(k)}</span>`).join('')}</div>
    ${q.subs ? (hideSubs ? `<div class="iv-hide">🔒 즉답형 질문지는 평가실에 들어가서 봐요 (구상실에서는 제시문만)</div>` : `<div class="iv-subs"><div class="box-lbl">즉답형 질문지</div>${q.subs.map((s,i)=>`<div>1-${i+1}. ${esc(s)}</div>`).join('')}</div>`)
      : `<div class="iv-ask"><b>질문</b> ${esc(q.ask)}</div>`}
    ${!inSet ? `<div class="iv-acts"><button class="pbtn pri" onclick="ivwStart('one','${q.id}')">⏱ 이 문항 연습</button></div>` : ''}
    <details class="iv-memo"${lsGet(memoK,'')?' open':''}><summary>📝 구상 메모 (이 기기에만 저장)</summary><textarea class="pin" rows="4" placeholder="키워드로 적어 두세요" oninput="try{localStorage.setItem('${memoK}',JSON.stringify(this.value))}catch(e){}">${esc(lsGet(memoK,''))}</textarea></details>
    ${!hideSubs && ph !== 'prep' && window.ivwVoiceBox ? ivwVoiceBox(q) : ''}
    ${showGrade && !hideSubs && ph !== 'prep' ? gradeBox(q) : ''}
    ${(window.IVW_MODEL||{})[q.id] ? `<details class="fold iv-fold iv-model"><summary><span class="fold-h">📄 모범 답변</span><span class="fold-hint">완성 답변 · 바로 보기</span></summary><div class="fold-body">${IVW_MODEL[q.id].split('\n').map(p=>`<p class="iv-mp">${esc(p)}</p>`).join('')}<div class="iv-note">예시 답변이에요. 같은 흐름으로 자기 경험과 교육관을 넣어 말해 보세요.</div></div></details>` : ''}
    ${hideHelp ? `<div class="iv-hide">🧭 답변 틀·예시 답변은 연습이 끝나면 보여요</div>` : !hideSubs ? `<details class="fold iv-fold"><summary><span class="fold-h">🧭 답변 틀 — ${esc(f.name||'')}</span><span class="fold-hint">패턴</span></summary><div class="fold-body"><ol class="iv-flow">${(f.flow||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div class="iv-tip">💬 ${esc(f.tip||'')}</div></div></details>
    <details class="fold iv-fold"><summary><span class="fold-h">💡 예시 답변 뼈대</span><span class="fold-hint">항목별</span></summary><div class="fold-body">${q.items.map((it,i)=>`<div class="iv-ex"><b>${i+1}. ${esc(it.n)}</b> — ${esc(it.ex)}</div>`).join('')}<div class="iv-note">예시일 뿐이에요. 같은 틀 안에서 자기 경험과 교육관으로 바꿔 말하세요.</div></div></details>
    ${(q.tips||[]).length?`<div class="list-box lb-trap"><div class="v2-lbl">⚠ 주의</div><ul>${q.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}` : ''}
  </div></div>`;
}

// ── 화면 ──
const TABS = [['year','📅 기출'],['set','⏱ 실전 세트'],['yq','🎯 예상'],['info','📋 시험 정보'],['frame','🧭 패턴'],['time','⚙ 설정']];
function chip(on, click, label) { return `<button class="cb" style="${on?'background:var(--t1);color:#fff;border-color:var(--t1);font-weight:700':''}" onclick="${String(click).replace(/"/g,'&quot;')}">${label}</button>`; }
function setList() { return [...years().map(y => ({k:String(y), n:`${y} 평가원 중등`})), ...[...new Set(L().filter(q=>q.set).map(q=>q.set))].map(s => ({k:s, n:s+' (새 출제)'}))]; }
function setName(k) { const s = setList().find(x => x.k === String(k)); return s ? s.n : k; }
function setQs(k) { return L().filter(q => (!q.origin && String(q.year) === String(k)) || q.set === k).sort((a,b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind)); }
function navHtml() {
  let h = `<div class="plan-tabs">${TABS.map(([id,n]) => `<button class="plan-tab${VT===id?' on':''}" onclick="ivwTab('${id}')">${n}</button>`).join('')}</div>`;
  if (VT === 'year') {
    const os = ['', ...[...new Set(L().filter(q=>q.origin).map(q=>q.origin))]];
    h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(FO===null,'ivwF("o",null)','전체 출처')}${os.map(o=>chip(FO===o,`ivwF("o","${o}")`,`${ORG[o]} <span style="opacity:.7">${L().filter(q=>q.year!=='예상'&&org(q)===o).length}</span>`)).join('')}</div></div>`;
    h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(FY===null,'ivwF("y",null)','전체')}${years(true).map(y=>chip(FY===y,`ivwF("y",${y})`,`'${String(y).slice(2)}`)).join('')}</div></div>
      <div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(FK===null,'ivwF("k",null)','전체 유형')}${KINDS.map(k=>chip(FK===k,`ivwF("k","${k}")`,KN[k])).join('')}</div></div>
      ${lwBars()}
      <div class="print-btns"><button onclick="ivwPrint('q')">🖨 문제지</button><button onclick="ivwPrint('s')">🖨 문제+답변 뼈대</button></div>`;
  } else if (VT === 'yq') {
    h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(FG===null,'ivwF("g",null)','전체 예상')}${chip(FG==='trend','ivwF("g","trend")','흐름 예상 (A~F)')}${chip(FG==='pol','ivwF("g","pol")','2026 정책·법령')}</div></div>
      <div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(FK===null,'ivwF("k",null)','전체 유형')}${KINDS.map(k=>chip(FK===k,`ivwF("k","${k}")`,KN[k])).join('')}</div></div>${lwBars()}`;
  } else if (VT === 'set') {
    const S = setList(); if (SETSEL === null) SETSEL = S[0] && S[0].k;
    h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${S.map(s=>chip(String(SETSEL)===s.k,`ivwSet('${s.k}')`,esc(s.n))).join('')}</div></div>`;
  }
  return h + timerBar();
}
function lwBars() {
  return `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(FL===null,'ivwF("l",null)','전체 난이도')}${LVS.map(l=>chip(FL===l,`ivwF("l","${l}")`,l)).join('')}</div></div>
    <div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap"><span class="iv-kwh">키워드 <small>여러 개 · 안 고르면 전체</small></span>${KW.map(([k])=>chip(FW.includes(k),`ivwF("w","${k}")`,esc(k))).join('')}${FW.length?chip(false,'ivwF("w",null)','✕ 해제'):''}</div></div>`;
}
function listHtml(qs) { return qs.length ? qs.map(q => qCard(q)).join('') : '<div class="empty">문항이 없어요</div>'; }
function contentHtml() {
  if (VT === 'year') {
    const qs = L().filter(passY).sort((a,b)=>(b.year-a.year)||(org(a)>org(b)?1:org(a)<org(b)?-1:0)||KINDS.indexOf(a.kind)-KINDS.indexOf(b.kind));
    return `<div class="th-intro">🎤 평가원 출제 지역(대전·충남·세종 포함) <b>중등 교과</b> 기출과, 평가원 초등·중등 비교과·자체 출제 지역 기출을 <b>고등학교 교과 교사 상황</b>으로 바꾼 문항이에요. 모두 수험생 복원본을 바탕으로 상황·조건·요구 항목을 살려 새로 쓴 문장이라 실제 문항과 표현이 다를 수 있어요. 문항을 펼쳐 <b>⏱ 연습</b> → 말한 뒤 <b>요소별 채점</b> → <b>○△× 기록</b>.</div><div class="iv-cnt">${qs.length}문항</div>` + listHtml(qs);
  }
  if (VT === 'yq') { const qs = L().filter(passQ); return `<div class="th-intro">🎯 <b>흐름 예상</b>(A~F)은 기출에 자주 나온 주제 비율로, <b>2026 정책·법령</b>(정책 A~E)은 2026년 시행 법령과 교육부·대전·충남·세종 정책을 근거로 <b>새로 출제</b>한 문항이에요. 정책 문항은 펼치면 📌 출제 근거가 보여요. 모두 실전 세트로도 풀 수 있어요.</div><div class="iv-cnt">${qs.length}문항</div>` + listHtml(qs); }
  if (VT === 'info') return infoHtml();
  if (VT === 'set') {
    const qs = setQs(SETSEL), on = TIMER && TIMER.mode==='set' && TIMER.ref===SETSEL;
    const t = TM();
    let h = `<div class="th-intro">⏱ 실제 순서대로: <b>구상 ${t.prep}분</b>(구상형 3문항 + 즉답형 제시문, 즉답형 질문은 가려짐) → <b>평가실 답변 ${t.ans}분</b>(즉답형 질문지 공개) → 끝나면 문항마다 요소별 채점. 시간은 ⚙ 시간 탭에서 바꿀 수 있어요.</div>`;
    if (!on) h += `<div class="pcard" style="text-align:center"><div class="pc-h" style="justify-content:center">${esc(setName(SETSEL))} · ${qs.length}문항</div><button class="pbtn pri wide" onclick="ivwStart('set','${SETSEL}')">구상 시작 ▶</button><div class="pc-note">시작 전에도 아래 문항을 펼쳐 볼 수 있지만, 실전처럼 하려면 바로 시작하세요.</div></div>`;
    if (on && TIMER.phase === 'end') {
      const tot = qs.reduce((a,q)=>{ const s = scoreOf(q, marks(q.id)); return {s:a.s+s.s, m:a.m+s.max}; }, {s:0,m:0});
      h += `<div class="pcard"><div class="pc-h">세트 요소별 점수 <span class="pc-n">${tot.s}/${tot.m}점 (적절 2 · 근거 부족 1 · 누락 0)</span></div></div>`;
    }
    return h + qs.map(q => qCard(q, {inSet:true, open: on})).join('');
  }
  if (VT === 'frame') {
    const F = window.IVW_FRAMES || {};
    let h = `<div class="th-intro">🧭 평가원 면접은 소재만 바뀌고 <b>묻는 틀</b>은 거의 같아요. 문항 번호를 보면 틀이 보여요.</div>`;
    h += `<div class="pcard"><div class="pc-h">기출에 나온 표현 → 실제로 요구하는 것</div><table class="ptab">${(window.IVW_MAP||[]).map(([a,b])=>`<tr style="cursor:default"><td class="tl">${esc(a)}</td><td class="tl"><b>→ ${esc(b)}</b></td></tr>`).join('')}</table><div class="pc-note">낯선 표현이 나와도 이 표로 바꿔 읽으면 같은 문제예요.</div></div>`;
    Object.keys(F).forEach(k => {
      const f = F[k], qs = L().filter(q => q.frame === k && q.year !== '예상').sort((a,b)=>b.year-a.year);
      h += `<div class="pcard"><div class="pc-h">${esc(f.name)} <span class="pc-n">${esc(f.use)}</span></div><ol class="iv-flow">${f.flow.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div class="iv-tip">💬 ${esc(f.tip)}</div>
        <div class="th-lk" style="margin-top:8px">같은 틀의 기출 ${qs.length}</div>${qs.map(q=>`<div class="iv-row" onclick="ivwGo('${q.id}')"><b>${q.year} ${KN[q.kind]}</b> ${esc(q.ask.replace(/^\[즉답형 질문지\]\s*/,'').slice(0,60))}${q.ask.length>60?'…':''}</div>`).join('')}</div>`;
    });
    h += `<div class="pcard"><div class="pc-h">시간·말하기 요령</div><ul class="iv-ul">${(window.IVW_TIME||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
    const cnt = {}; L().filter(q=>q.year!=='예상'&&!q.origin).forEach(q => cnt[q.topic] = (cnt[q.topic]||0)+1);
    h += `<div class="pcard"><div class="pc-h">주제별 기출 수 (2018~2025 중등 교과)</div>${Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<div class="iv-topic"><span>${esc(t)}</span><i style="width:${n*14}px"></i><b>${n}</b></div>`).join('')}</div>`;
    return h;
  }
  if (VT === 'time') {
    const t = TM();
    return `<div class="pcard"><div class="pc-h">⏱ 시간 설정</div>
      <div class="sf"><label>실전 세트 구상<input type="number" class="pin" step="0.5" value="${t.prep}" onchange="ivwTime('prep',this.value)"> 분</label><label>답변<input type="number" class="pin" step="0.5" value="${t.ans}" onchange="ivwTime('ans',this.value)"> 분</label></div>
      <div class="sf"><label>한 문항 연습 구상<input type="number" class="pin" step="0.5" value="${t.one_prep}" onchange="ivwTime('one_prep',this.value)"> 분</label><label>답변<input type="number" class="pin" step="0.5" value="${t.one_ans}" onchange="ivwTime('one_ans',this.value)"> 분</label></div>
      <div class="pc-note">평가원 지역 중등 기준 구상 10분 · 면접 10분이에요. 해마다 응시 지역 공고문에서 꼭 확인하고 바꿔 주세요. 시험이 가까우면 실제보다 1~2분 짧게 연습하는 것도 좋아요.</div></div>` + (window.ivwVoiceSettings ? ivwVoiceSettings() : '');
  }
  return '';
}
window.ivwTab = function(t) { VT = t; ivwRender(); window.scrollTo({top:0}); };
window.ivwF = function(k, v) { if (k==='y') FY = v; else if (k==='k') FK = v; else if (k==='o') FO = v; else if (k==='l') FL = v; else if (k==='g') FG = v; else if (k==='w') { FW = v===null ? [] : FW.includes(v) ? FW.filter(x=>x!==v) : [...FW, v]; } else FT = v; ivwRender(); };
window.ivwInfoGo = function(set) { VT = 'set'; SETSEL = set; ivwRender(); window.scrollTo({top:0}); };
function infoHtml() {
  const I = window.IVW_INFO; if (!I) return '';
  const c = I.common;
  let h = `<div class="th-intro">📋 응시 지역(대전·충남·세종) 2차 면접 구조와, 문항의 근거가 되는 2026 정책·법령이에요. 정책 문항은 🎯 예상 → 2026 정책·법령에서 풀 수 있어요.</div>`;
  h += `<div class="pcard"><div class="pc-h">${esc(c.title)}</div><table class="ptab iv-info">${c.rows.map(([a,b])=>`<tr style="cursor:default"><td class="tl"><b>${esc(a)}</b></td><td class="tl">${esc(b)}</td></tr>`).join('')}</table></div>`;
  h += `<div class="pcard"><div class="pc-h">출제 근거가 될 2026 법령·국가 정책</div>${c.laws.map(([a,d,b])=>`<div class="iv-law"><div><b>${esc(a)}</b> <span>${esc(d)}</span></div><div>${esc(b)}</div></div>`).join('')}<button class="pbtn pri wide" style="margin-top:8px" onclick="ivwTab('yq');ivwF('g','pol')">정책·법령 예상 문항 보기 ▶</button></div>`;
  I.regions.forEach(r => { h += `<div class="pcard"><div class="pc-h">${esc(r.k)} <span class="pc-n">${esc(r.vision)}</span></div><ul class="iv-ul">${r.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`; });
  h += `<div class="pcard" style="text-align:center"><button class="pbtn pri wide" onclick="ivwInfoGo('정책 A')">⏱ 정책 실전 세트 A로 연습</button><div class="pc-note">${esc(I.note)}</div></div>`;
  return h;
}
window.ivwSet = function(k) { SETSEL = k; ivwRender(); };
window.ivwGo = function(id) {
  const q = byId(id); if (!q) return;
  if (CUR_SUBJ !== KEY) { const b = [...document.querySelectorAll('.subj-btn')].find(b => (b.getAttribute('onclick')||'').includes(`'${KEY}'`)); selSubj(KEY, b); }
  VT = q.year === '예상' ? 'yq' : 'year'; FY = null; FK = null; FT = null; FO = null; FL = null; FW = []; FG = null; ivwRender();
  setTimeout(() => { const el = document.getElementById('c-'+id); if (!el) return; el.classList.add('open'); el.scrollIntoView({behavior:'smooth', block:'start'}); }, 120);
};
window.ivwRender = function() {
  const y = window.scrollY;
  document.getElementById('nav-area').innerHTML = navHtml();
  document.getElementById('content-area').innerHTML = contentHtml();
  document.body.classList.toggle('has-tbar', !!TIMER);
  tdraw(); window.scrollTo(0, y);
};

// ── 인쇄 ──
window.ivwPrint = function(mode) {
  const qs = L().filter(passY).sort((a,b)=>(b.year-a.year)||(org(a)>org(b)?1:org(a)<org(b)?-1:0)||KINDS.indexOf(a.kind)-KINDS.indexOf(b.kind));
  let root = document.getElementById('print-root'); if (!root) { root = document.createElement('div'); root.id = 'print-root'; document.body.appendChild(root); }
  const title = `2차 면접 기출 ${FY||'전체'}${FK?' '+KN[FK]:''}${FL?' '+FL:''}${FW.length?' '+FW.join('·'):''} ${mode==='q'?'문제지':'문제+답변 뼈대'}`;
  root.innerHTML = `<div class="pp-cover">${esc(title)}</div>` + qs.map(q => `<section class="pp-page${mode==='q'?' pp-q':''}"><div class="pp-head"><b>${esc(label(q))}</b><span>${esc(q.topic)}</span><span>요구 ${q.items.length}</span></div>
    <div class="pp-prob">${esc(q.text)}</div><div class="pp-box pp-chk"><b>질문</b> ${q.subs ? q.subs.map((s,i)=>`<div>1-${i+1}. ${esc(s)}</div>`).join('') : esc(q.ask)}</div>
    ${mode==='q' ? `<div class="pp-space">구상 메모</div>` : `<div class="pp-box pp-half"><b>요소별 채점 기준과 답변 뼈대</b><ul>${q.items.map(it=>`<li><b>${esc(it.n)}</b> (✔ ${esc(it.ck)}) — ${esc(it.ex)}</li>`).join('')}</ul></div>${(window.IVW_MODEL||{})[q.id]?`<div class="pp-box"><b>모범 답변</b>${IVW_MODEL[q.id].split('\n').map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}${(q.tips||[]).length?`<div class="pp-box pp-trap"><b>⚠ 주의</b><ul>${q.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}`}</section>`).join('');
  document.body.classList.add('printing');
  const old = document.title; document.title = title;
  setTimeout(() => window.print(), 300);
  window.addEventListener('afterprint', function done(){ document.body.classList.remove('printing'); document.title = old; window.removeEventListener('afterprint', done); });
};

// ── 기존 화면과 연결 ──
const _sel = window.selSubj, _render = window.render, _rc = window.renderContent, _print = window.printSheet;
window.selSubj = function(key, btn) {
  if (key !== KEY) return _sel(key, btn);
  CUR_SUBJ = KEY;
  const vb = document.querySelector('.view-bar'); if (vb) vb.style.display = 'none';
  document.querySelectorAll('.subj-btn').forEach(b=>b.classList.remove('on')); if (btn) btn.classList.add('on');
  document.getElementById('hdr-cnt').textContent = `2차 면접 · 기출·변형 ${L().filter(q=>q.year!=='예상').length} · 예상 ${L().filter(q=>q.year==='예상').length}`;
  ivwRender();
};
window.render = function() { if (CUR_SUBJ === KEY) return ivwRender(); return _render(); };
window.renderContent = function() { if (CUR_SUBJ === KEY) { document.getElementById('content-area').innerHTML = contentHtml(); return; } return _rc(); };
window.printSheet = function(mode) { if (CUR_SUBJ === KEY) return ivwPrint(mode); return _print(mode); };
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.getElementById('subj-tabs'); if (!tabs || !L().length) return;
  const ref = [...tabs.children].find(b => (b.getAttribute('onclick')||'').includes("'__sets'"));
  const html = `<button class="subj-btn" onclick="selSubj('${KEY}',this)">🎤 2차 면접</button>`;
  if (ref) ref.insertAdjacentHTML('afterend', html); else tabs.insertAdjacentHTML('beforeend', html);
});
const css = document.createElement('style');
css.textContent = `
.iv-tbar{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60;max-width:760px;margin:0 auto;box-shadow:0 6px 24px rgba(0,0,0,.28);padding:9px 12px;border-radius:12px;background:#1f2430;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:8px}
.iv-tbar.ans{background:#1a4a9f}.iv-tbar.end{background:#1a6b40}
.iv-ph{font-size:11px;opacity:.85}.iv-time{font-family:'DM Mono',monospace;font-size:26px;font-weight:700;letter-spacing:1px}.iv-time.low{color:#ffb4a8}
.iv-tb{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}.iv-tb .pbtn{padding:6px 10px}
.iv-ask{margin-top:8px;padding:8px 10px;border-radius:9px;background:#f1f5fb;border:1px solid #dbe5f2;font-size:13px;line-height:1.7;color:#1d3557}
.iv-subs{margin-top:8px;padding:8px 10px;border-radius:9px;background:#f5f0fb;border:1px solid #e0d4f0;font-size:13px;line-height:1.75;color:#3b2363}
.iv-hide{margin-top:8px;padding:10px;border-radius:9px;background:#f4f4f4;border:1px dashed #bbb;font-size:12.5px;color:#666;text-align:center}
.iv-acts{margin-top:8px}
.iv-memo{margin-top:8px}.iv-memo>summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--t2)}.iv-memo textarea{width:100%;margin-top:6px;box-sizing:border-box;line-height:1.6}
.ivg{margin-top:10px;padding:10px 12px;border:1px solid var(--b1);border-radius:12px;background:#fbfbfd}
.ivg-h{font-size:13px;font-weight:700;margin-bottom:4px}.ivg-t{font-size:12.5px;color:var(--t1)}.ivs{font-family:'DM Mono',monospace;font-size:11.5px;color:var(--t3);margin-left:4px}
.ivbar{display:flex;gap:4px;margin:7px 0 4px}.ivb{flex:1;height:7px;border-radius:4px;background:#e3e3e8}.ivb.ok{background:#2e8b57}.ivb.weak{background:#e3b23c}.ivb.miss{background:#e8a0a0}
.ivlg{display:flex;gap:10px;font-size:10.5px;color:var(--t3);margin-bottom:6px}.ivlg span::before{content:'';display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:3px;vertical-align:0}
.ivlg .ok::before{background:#2e8b57}.ivlg .weak::before{background:#e3b23c}.ivlg .miss::before{background:#e8a0a0}
.ivi{display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1px dashed var(--b1)}
.ivi-n{flex:1;min-width:0;font-size:12.5px;line-height:1.5}.ivi-n b{color:var(--t3);margin-right:2px}.ivi-c{font-size:10.5px;color:var(--t3);margin-top:1px}
.ivi-b{display:flex;gap:3px;flex:0 0 auto}
.ivm{padding:5px 7px;border-radius:8px;border:1px solid var(--b2);background:#fff;font-family:inherit;font-size:11px;font-weight:600;color:var(--t2);cursor:pointer;white-space:nowrap}
.ivm.ok.on{background:#e4f3ea;border-color:#2e8b57;color:#1a6b40}.ivm.weak.on{background:#fff1d6;border-color:#e3b23c;color:#8a5a00}.ivm.miss.on{background:#fde8ec;border-color:#e8a0a0;color:#b3261e}
.ivg-f{display:flex;gap:6px;justify-content:flex-end;margin-top:8px;flex-wrap:wrap}.pbtn.sm0{padding:6px 10px;font-size:11.5px}
.ivh{margin-top:6px;font-size:11px;color:var(--t2)}.ivg-n{margin-top:6px;font-size:10.5px;color:var(--t3);line-height:1.6}
.iv-fold{margin-top:8px}.iv-flow{margin:4px 0 6px;padding-left:20px;font-size:12.5px;line-height:1.8}.iv-tip{font-size:12px;color:#1a4a9f;line-height:1.7;background:#f1f5fb;border-radius:8px;padding:6px 9px}
.iv-model summary .fold-h{color:#1a4a9f}.iv-mp{font-size:13px;line-height:1.85;margin:0 0 8px;word-break:keep-all}
.iv-ex{font-size:12.5px;line-height:1.75;padding:4px 0;border-bottom:1px dashed var(--b1)}.iv-note{font-size:11px;color:var(--t3);margin-top:6px}
.iv-row{font-size:12px;padding:6px 0;border-top:1px dashed var(--b1);cursor:pointer;line-height:1.5}.iv-row b{color:#1a4a9f;margin-right:4px}
.iv-kwh{font-size:11.5px;font-weight:700;color:var(--t2);align-self:center;margin-right:2px}.iv-kwh small{font-weight:400;color:var(--t3)}
.iv-cnt{margin:6px 16px 0;font-size:11.5px;color:var(--t3)}
.iv-lv.기본{background:#eef6ee;color:#2e6b3a}.iv-lv.심화{background:#fff3df;color:#8a5a00}.iv-lv.고난도{background:#fde8ec;color:#b3261e}
.iv-basis{margin-top:8px;padding:7px 10px;border-radius:9px;background:#fffaf0;border:1px solid #f0dfb8;font-size:12px;line-height:1.7}.iv-basis summary{cursor:pointer;font-weight:700;color:#8a5a00}.iv-basis ul{margin:4px 0 0;padding-left:18px}
.iv-kws{margin-top:6px;display:flex;flex-wrap:wrap;gap:4px}.iv-kws span{font-size:10.5px;color:#1a4a9f;background:#eef3fb;border-radius:6px;padding:1px 6px}
.iv-law{padding:7px 0;border-top:1px dashed var(--b1);font-size:12.5px;line-height:1.65}.iv-law span{font-size:11px;color:var(--t3);margin-left:4px}
.iv-info td{font-size:12.5px;line-height:1.6;vertical-align:top}
.iv-ul{margin:0;padding-left:18px;font-size:12.5px;line-height:1.8}
.iv-topic{display:flex;align-items:center;gap:8px;font-size:12px;padding:3px 0}.iv-topic span{width:70px}.iv-topic i{height:8px;border-radius:4px;background:#1a4a9f;display:inline-block}
`;
document.head.appendChild(css);
})();

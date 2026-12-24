// 실전 세트 — 교육학 논술 1문항 + 전공 A(12) + 전공 B(11), 모두 새 출제. 타이머·인쇄(문제지 / 문제+풀이).
// 데이터: sets-<n>.js 가 window.SETS.push({no, edu:{...}, A:[...], B:[...]}) 로 넣는다.
(function(){
window.SETS = window.SETS || [];
const KEY = '__sets';
const SECS = [
  {id:'E', name:'교육학', min:60, full:'교육학 논술'},
  {id:'A', name:'전공 A', min:90, full:'전공 A'},
  {id:'B', name:'전공 B', min:90, full:'전공 B'}
];
let SET_NO = null, SEC = 'E';
const BUILT = {};

// ── 데이터 정리 ──
function thCard(subj, key) {
  const add = ((window.THX||{})[subj]||{}).add || {};
  for (const s in add) { const c = (add[s]||[]).find(c => c.k === key); if (c) return c; }
  return ((window.V2C||{})[subj]||{})[key] || null;
}
function subNameOf(subj, cat, sub) {
  const r = (((window.V2SUBS||{})[subj]||{})[cat]||[]).find(x => x[0]===sub);
  return r ? r[1] : '';
}
function catInfoOf(subj, cat) {
  const S = (window.SUBJECTS||{})[subj] || {};
  return (S.categories||[]).find(c=>c.id===cat) || (S.freqGroups||[]).find(g=>g.id===cat) || {name:cat, color:'#555', light:'#eee'};
}
function build(no) {
  if (BUILT[no]) return BUILT[no];
  const raw = window.SETS.find(s => s.no === no); if (!raw) return null;
  const mk = (sec, p, i) => {
    const id = `set${no}-${sec}${i+1}`;
    const concepts = [...(p.ck||[]).map(k => ((window.V2C||{})[p.subj]||{})[k]), ...(p.cards||[]).map(k => thCard(p.subj, k))].filter(Boolean);
    return Object.assign({}, p, {
      id, set:no, sec, no:i+1, v2:true, kind: p.kind || (p.pts<=2 ? '기입형' : '서술형'),
      subName: subNameOf(p.subj, p.cat, p.sub), concepts,
      flow: (p.fl||[]).map(([t,d],j,a) => ({k: j===a.length-1 ? 'goal' : 'thm', t, d:d||''})),
      methods: p.methods || [{name:'답안 작성', steps:(p.st||[]).map(([t,b,why]) => why ? {t,b,why} : {t,b})}]
    });
  };
  const e = raw.edu;
  const edu = Object.assign({}, e, {id:`set${no}-E1`, set:no, sec:'E', no:1, essay:true, subj:'교육학', pts:20, kind:'논술형',
    parts: (e.parts||[]).map(pt => Object.assign({}, pt, {concepts:(pt.ck||[]).map(k => thCard('교육학', k)).filter(Boolean)}))});
  return BUILT[no] = {no, title:raw.title || `실전 ${no}회`, E:[edu], A:(raw.A||[]).map((p,i)=>mk('A',p,i)), B:(raw.B||[]).map((p,i)=>mk('B',p,i))};
}
function list() { return window.SETS.map(s => s.no).sort((a,b)=>a-b); }
window.setsBuild = build; window.setsList = list;

// ── 타이머 ──
const T = {};   // key → {left(초), run, t0}
let TICK = null;
function tkey() { return `${SET_NO}-${SEC}`; }
function tget(k) {
  if (!T[k]) {
    const sec = SECS.find(s=>s.id===k.split('-')[1]);
    let left = sec.min*60;
    try { const v = localStorage.getItem('set_timer_'+k); if (v!==null && !isNaN(+v)) left = +v; } catch(e){}
    T[k] = {left, run:false, t0:0};
  }
  return T[k];
}
function tleft(t) { return t.run ? Math.max(0, t.left - (Date.now()-t.t0)/1000) : t.left; }
function tsave(k) { try { localStorage.setItem('set_timer_'+k, String(Math.round(tleft(T[k])))); } catch(e){} }
function tfmt(s) { s = Math.ceil(s); const m = Math.floor(s/60), r = s%60; return `${String(m).padStart(2,'0')}:${String(r).padStart(2,'0')}`; }
function tdraw() {
  const el = document.getElementById('set-time'); if (!el) return;
  const k = tkey(), t = tget(k), l = tleft(t);
  el.textContent = l<=0 ? '시간 종료' : tfmt(l);
  el.classList.toggle('end', l<=0); el.classList.toggle('low', l>0 && l<=600);
  const b = document.getElementById('set-tbtn'); if (b) b.textContent = t.run ? '⏸ 일시정지' : (l<=0 ? '끝' : (t.left < SECS.find(s=>s.id===SEC).min*60 ? '▶ 이어서' : '▶ 시작'));
  if (t.run && l<=0) { t.left = 0; t.run = false; tsave(k); }
}
window.setTimerToggle = function() {
  const k = tkey(), t = tget(k);
  if (t.run) { t.left = tleft(t); t.run = false; tsave(k); }
  else if (t.left > 0) { t.t0 = Date.now(); t.run = true; }
  tdraw();
};
window.setTimerReset = function() {
  const k = tkey(), t = tget(k);
  if (!confirm('타이머를 처음 시간으로 되돌릴까요?')) return;
  t.left = SECS.find(s=>s.id===SEC).min*60; t.run = false; tsave(k); tdraw();
};
function ensureTick() { if (!TICK) TICK = setInterval(() => { if (CUR_SUBJ===KEY) tdraw(); Object.keys(T).forEach(k => { if (T[k].run) tsave(k); }); }, 1000); }

// ── 화면 ──
function navHtml() {
  const L = list();
  if (!L.length) return '';
  const S = build(SET_NO);
  const sec = SECS.find(s=>s.id===SEC);
  const n = S[SEC].length;
  return `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${L.map(no=>`<button class="cb" style="${no===SET_NO?'background:var(--t1);color:#fff;border-color:var(--t1);font-weight:700':''}" onclick="setPick(${no})">실전 ${no}회</button>`).join('')}</div></div>
  <div class="set-secs">${SECS.map(s=>`<button class="set-sec${s.id===SEC?' on':''}" onclick="setSec('${s.id}')">${s.name}<span>${s.min}분 · ${S[s.id].length}문항</span></button>`).join('')}</div>
  <div class="set-bar">
    <span class="set-time" id="set-time">--:--</span>
    <button class="set-b" id="set-tbtn" onclick="setTimerToggle()">▶ 시작</button>
    <button class="set-b" onclick="setTimerReset()">↺</button>
    <span style="flex:1"></span>
    <button class="set-b" onclick="setPrint('q')">🖨 문제지</button>
    <button class="set-b" onclick="setPrint('s')">🖨 문제+풀이</button>
  </div>`;
}
function stripRel(h) { return h.replace(/<div class="list-box" style="padding:10px 0 0"><div class="v2-lbl">🔗 같은 유형 기출<\/div><div class="rel">[\s\S]*?<\/div><\/div>/, ''); }
function solHtml(p) {
  const save = CUR_SUBJ; CUR_SUBJ = p.subj;
  let h = '';
  try {
    const c = catInfoOf(p.subj, p.cat);
    h = p.essay ? eduBody(p) : stripRel(v2Body(p, c.color, c.light));
  } finally { CUR_SUBJ = save; }
  return h;
}
function scope(p) {
  if (p.essay) return (p.parts||[]).map(pt => { const a = (window.EDU_AREAS||[]).find(x=>x.id===pt.area); return a ? a.name : pt.area; }).join(' · ');
  return `${p.subj === '확률과 통계' ? '확률과 통계' : p.subj} › ${p.subName || catInfoOf(p.subj,p.cat).name}`;
}
function cardSet(p) {
  const secName = SECS.find(s=>s.id===p.sec).name;
  return `<div class="card open set-card" id="c-${p.id}" style="border-left-color:#3a3a3a">
  <div class="card-head" style="cursor:default"><div class="card-meta"><div class="tags">
    <span class="tag t-yq">실전 ${p.set}회</span>
    <span class="tag ${p.sec==='B'?'t-b':'t-a'}">${p.essay ? '교육학' : secName.replace(' ','') + ' ' + p.no + '번'}</span>
    <span class="tag t-pts">${p.pts}점</span>
    <span class="tag ${p.kind==='기입형'?'t-kind-g':'t-kind-s'}">${p.kind}</span>
  </div>${window.gradeBar ? gradeBar('실전|'+p.id) : ''}</div></div>
  <div class="card-body">
    <div class="prob-box"><div class="box-lbl">문제</div><div class="prob-text">${esc(p.problem)}</div></div>
    ${p.essay && p.rubric ? `<div class="set-rubric">${p.rubric.map(r=>`<div>${fmt(r)}</div>`).join('')}</div>` : ''}
    ${p.fig ? `<div class="diagram-box">${p.fig}</div>` : ''}
    <details class="set-sol" ontoggle="if(this.open)renderMath(this)"><summary>해설 보기 <span>출제 범위: ${esc(scope(p))}</span></summary>${solHtml(p)}</details>
  </div></div>`;
}
function contentHtml() {
  const L = list();
  if (!L.length) return `<div class="empty">실전 세트는 준비 중이에요</div>`;
  const S = build(SET_NO), sec = SECS.find(s=>s.id===SEC);
  const intro = `<div class="th-intro">📝 <b>${S.title} · ${sec.full}</b> (${sec.min}분) — 모두 새로 출제한 문항이에요. 실제 시험처럼 타이머를 켜고 풀어 본 뒤, 문항마다 <b>해설 보기</b>를 펼쳐 채점하세요. 해설을 펼치면 출제 범위(과목·소단원)가 보여요.</div>`;
  return intro + S[SEC].map(cardSet).join('');
}
window.setsRender = function() {
  ensureTick();
  const L = list();
  if (SET_NO === null || !L.includes(SET_NO)) SET_NO = L[0] ?? null;
  document.getElementById('nav-area').innerHTML = navHtml();
  document.getElementById('content-area').innerHTML = contentHtml();
  tdraw();
  setTimeout(()=>renderMath(), 80);
};
window.setPick = function(no) { SET_NO = no; setsRender(); window.scrollTo(0,0); };
window.setSec = function(s) { SEC = s; setsRender(); window.scrollTo(0,0); };

// ── 인쇄 ──
function stepsPrint(p) {
  return (p.methods||[]).map((m,i)=>`<div class="pp-mt">${p.methods.length>1?`풀이 ${i+1} · `:''}${esc(m.name)}</div>`+
    (m.steps||[]).map((st,j)=>`<div class="pp-step"><div class="pp-st"><b>STEP ${j+1}</b> ${fmt(st.t)}</div><div class="pp-b">${fmt(st.b)}</div>${st.why?`<div class="pp-why"><b>왜?</b> ${fmt(st.why)}</div>`:''}</div>`).join('')).join('');
}
function lst(arr, cls, lbl) { return arr && arr.length ? `<div class="pp-box ${cls}"><b>${lbl}</b><ul>${arr.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div>` : ''; }
function eduPartPrint(pt, k) {
  const a = (window.EDU_AREAS||[]).find(x=>x.id===pt.area) || {name:pt.area};
  return `<div class="pp-step"><div class="pp-st"><b>본론 ${k+1}</b> ${esc(a.name)} (${pt.pts}점)</div>
    <div class="pp-b"><b>요구</b> ${fmt(pt.q)}</div>
    <div class="pp-b">${(pt.ans||[]).map(x=>`<div>${fmt(x)}</div>`).join('')}${pt.link?`<div><b>🔗</b> ${fmt(pt.link)}</div>`:''}</div>
    ${(pt.alts||[]).length?`<div class="pp-why"><b>✅ 이렇게 써도 정답</b>${pt.alts.map(x=>`<div>• <b>${fmt(x.n)}</b> ${fmt(x.a)}</div>`).join('')}</div>`:''}
    ${(pt.traps||[]).length?`<div class="pp-why"><b>⚠ 함정</b> ${pt.traps.map(fmt).join(' / ')}</div>`:''}</div>`;
}
function head(p) {
  return `<div class="pp-head"><b>실전 ${p.set}회 ${p.essay ? '교육학' : (p.sec==='A'?'전공 A':'전공 B') + ' ' + p.no + '번'}</b><span>${p.kind}</span><span>${p.pts}점</span></div>`;
}
window.setPrint = function(mode) {
  const S = build(SET_NO); if (!S) return;
  const sec = SECS.find(s=>s.id===SEC), ps = S[SEC];
  let root = document.getElementById('print-root');
  if (!root) { root = document.createElement('div'); root.id = 'print-root'; document.body.appendChild(root); }
  const title = `${S.title} ${sec.full} ${mode==='q'?'문제지':'문제+풀이'} (${sec.min}분)`;
  let html = '';
  if (mode === 'q') {
    html = ps.map(p => `<section class="pp-page pp-q">${head(p)}<div class="pp-prob">${esc(p.problem)}</div>
      ${p.essay && p.rubric ? `<div class="pp-box pp-chk"><b>배점</b>${p.rubric.map(r=>`<div>${fmt(r)}</div>`).join('')}</div>` : ''}
      <div class="pp-space">${p.essay ? '답안 (서론 · 본론 · 결론)' : '풀이'}</div></section>`).join('');
    if (!ps[0].essay) html += `<section class="pp-page"><h2 class="pp-h2">정답표</h2><table class="pp-key"><tr><th>번호</th><th>배점</th><th>정답</th></tr>${ps.map(p=>`<tr><td>${p.no}</td><td>${p.pts}</td><td>${fmt(p.answer)}</td></tr>`).join('')}</table></section>`;
  } else {
    html = ps.map(p => p.essay
      ? `<section class="pp-page">${head(p)}<div class="pp-prob">${esc(p.problem)}</div>
         ${p.rubric ? `<div class="pp-box pp-chk"><b>배점</b>${p.rubric.map(r=>`<div>${fmt(r)}</div>`).join('')}</div>` : ''}
         ${p.intro?`<div class="pp-box pp-idea"><b>서론</b> ${fmt(p.intro)}</div>`:''}${(p.parts||[]).map(eduPartPrint).join('')}${p.outro?`<div class="pp-box pp-idea"><b>결론</b> ${fmt(p.outro)}</div>`:''}</section>`
      : `<section class="pp-page">${head(p)}<div class="pp-meta">출제 범위: ${esc(scope(p))}</div>
         <div class="pp-prob">${esc(p.problem)}</div>
         ${p.idea?`<div class="pp-box pp-idea"><b>💡 전략</b> ${fmt(p.idea)}</div>`:''}
         ${stepsPrint(p)}
         <div class="pp-ans"><b>정답</b> ${fmt(p.answer)}</div>
         ${lst(p.half,'pp-half','✅ 절반 확보 포인트')}${lst(p.check,'pp-chk','✔ 실수 방지 체크')}${lst(p.traps,'pp-trap','⚠ 함정')}</section>`).join('');
  }
  root.innerHTML = `<div class="pp-cover">${esc(title)}</div>` + html;
  renderMath(root); fitPrint(root);
  document.body.classList.add('printing');
  const old = document.title; document.title = title;
  setTimeout(()=>{ window.print(); }, 300);
  window.addEventListener('afterprint', function done(){ document.body.classList.remove('printing'); document.title = old; window.removeEventListener('afterprint', done); });
};

// ── 기존 화면과 연결: 과목 탭 끝에 '실전 세트' 추가 ──
const _sel = window.selSubj, _render = window.render, _rc = window.renderContent, _print = window.printSheet;
window.selSubj = function(key, btn) {
  const vb = document.querySelector('.view-bar');
  if (key !== KEY) { if (vb) vb.style.display = ''; return _sel(key, btn); }
  CUR_SUBJ = KEY;
  if (vb) vb.style.display = 'none';
  document.querySelectorAll('.subj-btn').forEach(b=>b.classList.remove('on'));
  if (btn) btn.classList.add('on');
  document.getElementById('hdr-cnt').textContent = `실전 세트 ${list().length}회분 · 교육학 60분 + 전공 A 90분 + 전공 B 90분`;
  setsRender();
};
window.render = function() { if (CUR_SUBJ === KEY) return setsRender(); return _render(); };
window.renderContent = function() { if (CUR_SUBJ === KEY) { document.getElementById('content-area').innerHTML = contentHtml(); return; } return _rc(); };
window.printSheet = function(mode) { if (CUR_SUBJ === KEY) return setPrint(mode); return _print(mode); };
document.addEventListener('DOMContentLoaded', () => {
  if (!list().length) return;
  const tabs = document.getElementById('subj-tabs'); if (!tabs) return;
  tabs.insertAdjacentHTML('beforeend', `<button class="subj-btn" onclick="selSubj('${KEY}',this)">📝 실전 세트</button>`);
});
const css = document.createElement('style');
css.textContent = `
.set-secs{display:flex;gap:6px;padding:8px 14px 0}
.set-sec{flex:1;padding:8px 6px;border:1px solid var(--b2);border-radius:10px;background:var(--s1);font-family:inherit;font-size:13px;font-weight:700;color:var(--t2);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
.set-sec span{font-size:10.5px;font-weight:500;color:var(--t3)}
.set-sec.on{background:var(--t1);color:#fff;border-color:var(--t1)}.set-sec.on span{color:#ddd}
.set-bar{display:flex;align-items:center;gap:6px;padding:8px 14px;flex-wrap:wrap}
.set-time{font-family:'DM Mono',monospace;font-size:22px;font-weight:700;letter-spacing:1px;min-width:92px;color:var(--t1)}
.set-time.low{color:#b85c00}.set-time.end{color:#b3261e;font-size:16px}
.set-b{padding:6px 10px;border-radius:8px;border:1px solid var(--b2);background:var(--s1);font-family:inherit;font-size:12px;color:var(--t1);cursor:pointer}
.set-card .card-body{display:block}
.set-sol{margin-top:10px;border-top:1px dashed var(--b2);padding-top:8px}
.set-sol>summary{cursor:pointer;font-size:13px;font-weight:700;color:#1a4a9f;list-style:none;padding:6px 14px}
.set-sol>summary span{display:block;font-size:11px;font-weight:500;color:var(--t3);margin-top:2px}
.set-rubric{margin-top:8px;padding:8px 10px;border:1px solid var(--b2);border-radius:8px;font-size:12px;line-height:1.7;background:var(--s1)}
`;
document.head.appendChild(css);
})();

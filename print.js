// 인쇄(문제지·해설지): 지금 화면에 보이는 범위를 그대로 출력한다.
(function(){
function visibleProblems() {
  const S = window.SUBJECTS[CUR_SUBJ]; if (!S) return [];
  const ids = [...document.querySelectorAll('#content-area .card')].map(c=>c.id.replace(/^c-/,''));
  const Y = window.yqList ? yqList(CUR_SUBJ) : [];
  return ids.map(id=>(S.problems||[]).find(p=>p.id===id) || Y.find(p=>p.id===id)).filter(Boolean);
}
function head(p) {
  return `<div class="pp-head"><b>${plab(p)}</b>
    <span>${esc(CUR_SUBJ)} › ${esc(catName(p.cat))}${p.subName?' › '+esc(p.subName):''}</span>
    <span>${p.pts}점 · ${kindOf(p)}</span></div>`;
}
function plab(p) { return p.yq ? esc(yqLabel(p)) : `${p.year} ${esc(p.type)} ${esc(p.id.replace(/^\d{4}[ab]/,''))}번`; }
function stepsHtml(p) {
  if (p.methods) return p.methods.map((m,i)=>`<div class="pp-mt">${p.methods.length>1?`풀이 ${i+1} · `:''}${esc(m.name)}</div>`+
    (m.steps||[]).map((st,j)=>`<div class="pp-step"><div class="pp-st"><b>STEP ${j+1}</b> ${fmt(st.t)}</div><div class="pp-b">${fmt(st.b)}</div>${st.why?`<div class="pp-why"><b>왜?</b> ${fmt(st.why)}</div>`:''}</div>`).join('')).join('');
  return (p.steps||[]).map(st=>`<div class="pp-step"><div class="pp-st"><b>${esc(st.num)}</b> ${esc(st.title)}</div><div class="pp-b">${esc(st.body)}</div></div>`).join('')
    + (p.footnotes&&p.footnotes.length ? `<div class="pp-why">${p.footnotes.map(f=>`<div>${esc(f.n)} ${esc(f.text)}</div>`).join('')}</div>` : '');
}
function list(arr, cls, lbl) {
  return arr && arr.length ? `<div class="pp-box ${cls}"><b>${lbl}</b><ul>${arr.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div>` : '';
}
function problemSheet(ps) {
  const pages = ps.map((p,i)=>`<section class="pp-page pp-q">${head(p)}
    <div class="pp-no">문제 ${i+1}</div><div class="pp-prob">${esc(p.problem)}</div>
    ${p.probFig?`<div class="pp-dia">${p.probFig}</div>`:''}
    <div class="pp-space">풀이</div></section>`).join('');
  const key = `<section class="pp-page"><h2 class="pp-h2">정답표</h2><table class="pp-key"><tr><th>#</th><th>문항</th><th>정답</th></tr>
    ${ps.map((p,i)=>`<tr><td>${i+1}</td><td>${plab(p)}</td><td>${fmt(p.answer)}</td></tr>`).join('')}</table></section>`;
  return pages + key;
}
function solutionSheet(ps) {
  const S = window.SUBJECTS[CUR_SUBJ];
  const groups = []; const by = {};
  ps.forEach(p=>{ const k = p.cat+'|'+(p.sub||''); if(!by[k]){ by[k]={cat:p.cat, sub:p.sub, subName:p.subName, ps:[]}; groups.push(by[k]); } by[k].ps.push(p); });
  return groups.map(g=>{
    const seen = new Set(); const cs = [];
    const key = n => String(n).split(/=|—|\(/)[0].replace(/\s+/g,'').trim();
    g.ps.forEach(p=>(p.concepts||[]).forEach(c=>{ const k=key(c.name); if(!seen.has(k)){ seen.add(k); cs.push(c); } }));
    const algo = ((window.V2ALGO||{})[CUR_SUBJ]||{})[g.sub];
    const intro = `<section class="pp-page pp-intro"><h2 class="pp-h2">${esc(catName(g.cat))}${g.subName?' › '+esc(g.subName):''}</h2>
      <div class="pp-meta">문항 ${g.ps.length}개: ${g.ps.map(p=>p.yq?esc(yqLabel(p)):`${p.year} ${esc(p.type.slice(2))}${esc(p.id.replace(/^\d{4}[ab]/,''))}`).join(', ')}</div>
      ${cs.length?`<h3 class="pp-h3">📘 이 소단원에 쓰이는 개념</h3>${cs.map(c=>`<div class="pp-cc"><div class="pp-ccn">${fmt(c.name)}</div>
        ${c.easy?`<div><b>쉽게</b> ${fmt(c.easy)}</div>`:''}${c.formal?`<div><b>정확히</b> ${fmt(c.formal)}</div>`:''}${c.ex?`<div><b>예시</b> ${fmt(c.ex)}</div>`:''}</div>`).join('')}`:''}
      ${algo?`<h3 class="pp-h3">🧭 유형별 알고리즘</h3>${algoHtml(algo)}`:''}
    </section>`;
    const pages = g.ps.map(p=>`<section class="pp-page">${head(p)}
      <div class="pp-prob">${esc(p.problem)}</div>
      ${p.diagram?`<div class="pp-dia">${p.diagram}</div>`:''}
      ${p.idea?`<div class="pp-box pp-idea"><b>💡 전략</b> ${fmt(p.idea)}</div>`:''}
      ${p.flow?`<div class="pp-flow"><b>🗺 이론 지도</b> ${p.flow.map(n=>fmt(n.t)).join(' → ')}</div>`:''}
      ${stepsHtml(p)}
      <div class="pp-ans"><b>정답</b> ${fmt(p.answer)}</div>
      ${list(p.half,'pp-half','✅ 절반 확보 포인트')}${list(p.check,'pp-chk','✔ 실수 방지 체크')}${list(p.traps,'pp-trap','⚠ 함정')}
    </section>`).join('');
    return intro + pages;
  }).join('');
}
window.algoHtml = function(a) {
  return `<div class="algo">${a.when?`<div class="algo-when"><b>언제?</b> ${fmt(a.when)}</div>`:''}<ol>${(a.steps||[]).map(s=>`<li>${fmt(s)}</li>`).join('')}</ol>${a.tip?`<div class="algo-tip"><b>팁</b> ${fmt(a.tip)}</div>`:''}</div>`;
};
window.printSheet = function(mode) {
  if (CUR_SUBJ==='교육학' && window.eduPrint) return eduPrint(mode);
  const ps = visibleProblems();
  if (!ps.length) { alert('인쇄할 문제가 없어요. 과목과 범위를 먼저 골라 주세요.'); return; }
  if (ps.length > 40 && !confirm(`${ps.length}문항이에요. 범위를 좁히면(소단원·연도) 더 빨라요. 계속할까요?`)) return;
  let root = document.getElementById('print-root');
  if (!root) { root = document.createElement('div'); root.id = 'print-root'; document.body.appendChild(root); }
  const title = `${CUR_SUBJ} ${CUR_VIEW==='yq'?'예상문항 ':''}${mode==='q'?'문제지':'해설지'} (${ps.length}문항)`;
  root.innerHTML = `<div class="pp-cover">${esc(title)}</div>` + (mode==='q' ? problemSheet(ps) : solutionSheet(ps));
  renderMath(root); fitPrint(root);
  document.body.classList.add('printing');
  const old = document.title; document.title = title;
  setTimeout(()=>{ window.print(); }, 300);
  window.addEventListener('afterprint', function done(){ document.body.classList.remove('printing'); document.title = old; window.removeEventListener('afterprint', done); });
};
})();

// 교육학 논술: 연도별 카드(지문 전체 + 하위 질문별 답안·연계 문장), 단원별 보기(하위 질문 단위), 인쇄
(function(){
const SUBJ = '교육학';
// 영역(대단원)
const AREAS = [
  {id:'cur',   name:'교육과정',            color:'#1a5a8a', light:'#e8f0f7'},
  {id:'eval',  name:'교육평가·연구',        color:'#8a5a00', light:'#fbf1dc'},
  {id:'inst',  name:'교수-학습·교육공학',   color:'#2d6a4a', light:'#e6f3ec'},
  {id:'admin', name:'교육행정',            color:'#6b4a99', light:'#f0eaf7'},
  {id:'psy',   name:'교육심리',            color:'#8a3d2d', light:'#f7ece8'},
  {id:'phil',  name:'교육철학·교육사',      color:'#4a4a4a', light:'#eeeeee'},
  {id:'soc',   name:'교육사회학',          color:'#2d5f7a', light:'#e5f0f5'},
  {id:'guid',  name:'생활지도·상담',        color:'#7a2d5f', light:'#f5e6ef'}
];
window.EDU_AREAS = AREAS;
const areaInfo = id => AREAS.find(a=>a.id===id) || {name:id, color:'#555', light:'#eee'};
let EDU_SUB = null;

// 하위 질문(파트) 목록: {id, pid, k, p, part}
function units() {
  const S = window.SUBJECTS[SUBJ]; const out = [];
  (S.problems||[]).forEach(p => (p.parts||[]).forEach((pt,k) => out.push({id:`${p.id}-${k+1}`, pid:p.id, k, p, part:pt})));
  return out;
}
window.eduUnits = units;
function subsOf(area) { return ((window.V2SUBS||{})[SUBJ]||{})[area] || []; }
function subName(area, sid) { const r = subsOf(area).find(x=>x[0]===sid); return r ? r[1] : ''; }

// 로드 시 카테고리·빈도 그룹 교체
// 소단원(이름만 정의, 하위 질문 id는 eduInit에서 채움)
const SUBDEF = {
  cur:  [['dev','교육과정 개발 모형'],['type','교육과정 유형'],['org','내용 선정·조직·통합'],['oper','운영·재구성·정책']],
  eval: [['kind','평가 유형(기준·시기·주체)'],['valid','타당도·신뢰도'],['tool','평가도구·문항·검사'],['research','교육연구·통계']],
  inst: [['design','교수설계 모형'],['constr','구성주의 학습'],['motiv','학습동기·협동학습'],['online','원격·온라인 수업']],
  admin:[['lead','리더십'],['orgth','조직론·학교문화'],['plan','기획·의사결정'],['sup','장학·교원연수'],['sys','학교 제도·법규']],
  psy:  [['intel','지능·개인차'],['devp','발달 이론'],['learn','학습이론'],['mot','동기이론']],
  phil: [['philo','교육철학'],['hist','교육사']],
  soc:  [['soct','교육사회학 이론'],['eq','교육 평등·불평등']],
  guid: [['coun','상담 이론'],['career','진로 이론·생활지도']]
};
window.eduInit = function() {
  const S = window.SUBJECTS[SUBJ]; if (!S) return;
  window.V2SUBS = window.V2SUBS || {};
  const VS = window.V2SUBS[SUBJ] = {};
  Object.keys(SUBDEF).forEach(a => VS[a] = SUBDEF[a].map(([sid,name]) => [sid, name, []]));
  units().forEach(u => { const r = (VS[u.part.area]||[]).find(x=>x[0]===u.part.sub); if (r) r[2].push(u.id); });
  S.subs = VS;
  S.categories = AREAS;
  const us = units();
  S.freqGroups = AREAS.map(a => {
    const n = us.filter(u=>u.part.area===a.id).length;
    const yrs = [...new Set(us.filter(u=>u.part.area===a.id).map(u=>u.p.year))];
    return Object.assign({}, a, {count:n, stars:n>=12?'★★★★':n>=8?'★★★':n>=3?'★★':n?'★':'☆', desc:'', problems:us.filter(u=>u.part.area===a.id).map(u=>u.pid), years:yrs});
  });
  (S.problems||[]).forEach(p => { if (p.parts && p.parts.length) p.cat = p.parts[0].area; });
};

// ── 연도별 카드 본문 ──
function partHtml(p, pt, k, opt) {
  const a = areaInfo(pt.area), sn = subName(pt.area, pt.sub);
  const review = opt && opt.review;
  return `<div class="edu-part" style="border-left-color:${a.color}">
    <div class="edu-ph"><span class="edu-no" style="background:${a.light};color:${a.color}">${opt&&opt.yq?'예상 하위질문':'본론 '+(k+1)}</span><span class="tag" style="background:${a.light};color:${a.color}">${esc(a.name)}${sn?' › '+esc(sn):''}</span><span class="edu-pts">${pt.pts}점</span></div>
    <div class="edu-q"><b>요구</b> ${fmt(pt.q)}</div>
    ${!review && pt.cue && pt.cue.length ? `<div class="edu-cue"><div class="edu-lbl">📍 지문 단서</div>${pt.cue.map(c=>`<div class="edu-quote">${fmt(c)}</div>`).join('')}</div>` : ''}
    <div class="edu-ans"><div class="edu-lbl">✍ 답안 문장</div>${(pt.ans||[]).map(x=>`<p>${fmt(x)}</p>`).join('')}
      ${pt.link?`<p class="edu-link">🔗 ${fmt(pt.link)}</p>`:''}</div>
    ${pt.alts && pt.alts.length ? `<div class="list-box lb-alt"><details class="fold"><summary><span class="v2-lbl" style="display:inline">✅ 이렇게 써도 정답</span><span class="fold-hint">${pt.alts.length}개</span></summary><div class="fold-body">${pt.alts.map(x=>`<div class="alt-i"><b>${fmt(x.n)}</b><div>${fmt(x.a)}</div>${x.w?`<div class="alt-w">💡 ${fmt(x.w)}</div>`:''}</div>`).join('')}</div></details></div>` : ''}
    ${!review && pt.why ? `<details class="why"><summary>왜 이 답이지?</summary><div class="why-b">${fmt(pt.why)}</div></details>` : ''}
    ${!review && pt.traps && pt.traps.length ? `<div class="list-box lb-trap"><details class="fold"><summary><span class="v2-lbl" style="display:inline">⚠ 함정</span><span class="fold-hint">${pt.traps.length}개</span></summary><div class="fold-body"><ul>${pt.traps.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div></details></div>` : ''}
    ${!review && pt.concepts && pt.concepts.length ? `<div class="edu-cc">${pt.concepts.map(c=>`<details class="cc"><summary>${fmt(c.name)}</summary><div class="cc-body">
      ${c.easy?`<div class="cc-row"><span class="cc-k e">쉽게</span>${fmt(c.easy)}</div>`:''}
      ${c.formal?`<div class="cc-row"><span class="cc-k f">답안용</span>${fmt(c.formal)}</div>`:''}
      ${c.ex?`<div class="cc-row"><span class="cc-k x">예시</span>${fmt(c.ex)}</div>`:''}
      ${c.tip?`<div class="cc-row"><span class="cc-k t">구분</span>${fmt(c.tip)}</div>`:''}</div></details>`).join('')}</div>` : ''}
  </div>`;
}
window.eduBody = function(p) {
  if (p.yq) return `<div class="v2-sec"><div class="v2-lbl">💡 연계할 논술 주제(가정)</div><div class="idea">‘${fmt(p.theme||'')}’ — 답안 문장 뒤의 🔗 연계 문장이 이 주제로 이어 주는 한 줄이에요.</div></div>
    <div class="sol">${(p.parts||[]).map((pt,k)=>partHtml(p,pt,k,{review:REVIEW, yq:true})).join('')}</div>`;
  const skel = `<div class="edu-skel"><span>서론</span>${(p.parts||[]).map((pt,k)=>`<span style="background:${areaInfo(pt.area).light};color:${areaInfo(pt.area).color}">본론${k+1} ${esc(areaInfo(pt.area).name)}</span>`).join('')}<span>결론</span></div>`;
  return `<div class="v2-sec">
      ${p.rubric?`<details class="fold"><summary><span class="fold-h">📋 배점</span><span class="fold-hint">채점 요소 ${p.rubric.length}줄</span></summary><div class="fold-body edu-rubric">${p.rubric.map(r=>`<div>${fmt(r)}</div>`).join('')}</div></details>`:''}
      <div class="v2-lbl">💡 주제 · 답안 골격</div><div class="idea"><b>주제</b> ‘${fmt(p.theme)}’${skel}</div>
    </div>
    <div class="sol">
      ${p.intro?`<div class="edu-io"><div class="edu-lbl">📝 서론 예시</div><p>${fmt(p.intro)}</p></div>`:''}
      ${(p.parts||[]).map((pt,k)=>partHtml(p,pt,k,{review:REVIEW})).join('')}
      ${p.outro?`<div class="edu-io"><div class="edu-lbl">📝 결론 예시</div><p>${fmt(p.outro)}</p></div>`:''}
    </div>`;
};

// ── 단원별 보기 (하위 질문 단위) ──
window.eduFreqNav = function() {
  const S = window.SUBJECTS[SUBJ]; const groups = S.freqGroups || [];
  const us = units();
  const fc = CUR_FCAT || (groups[0]&&groups[0].id);
  const info = areaInfo(fc);
  const subs = subsOf(fc);
  const cnt = sid => us.filter(u=>u.part.area===fc && u.part.sub===sid).length;
  const chip = (sid,label,on) => `<button class="cb" style="${on?`background:${info.light};color:${info.color};border-color:${info.color}55;font-weight:700`:''}" onclick="eduSetSub(${sid?`'${sid}'`:'null'})">${label}</button>`;
  return `<div class="fcat-bar"><div class="fcat-inner">
      ${groups.map(g=>`<button class="fcat-btn" style="min-width:84px;flex-shrink:0;white-space:nowrap;${fc===g.id?`background:${g.color}18;color:${g.color};border-color:${g.color}55`:''}" onclick="eduSetArea('${g.id}')">${esc(g.name)}<span class="fc-stars">${esc(g.stars)}</span><span class="fc-cnt">${g.count}회 출제</span></button>`).join('')}
    </div></div>
    ${subs.length?`<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(null,'전체',EDU_SUB===null)}${subs.map(([sid,name])=>chip(sid,`${esc(name)} <span style="opacity:.7">${cnt(sid)}회</span>`,EDU_SUB===sid)).join('')}</div></div>`:''}
    <div class="print-btns"><button onclick="printSheet('q')">🖨 문제지</button><button onclick="printSheet('s')">🖨 답안지</button></div>`;
};
window.eduSetArea = function(a) { CUR_FCAT = a; EDU_SUB = null; renderNav(); renderContent(); setTimeout(()=>renderMath(),80); };
window.eduSetSub = function(s) { EDU_SUB = s; renderNav(); renderContent(); setTimeout(()=>renderMath(),80); };
window.eduReset = function(){ EDU_SUB = null; };
function eduScope() {
  const fc = CUR_FCAT;
  return units().filter(u=>u.part.area===fc && (!EDU_SUB || u.part.sub===EDU_SUB)).sort((a,b)=>b.p.year-a.p.year);
}
window.eduFreq = function() {
  const us = eduScope();
  const algo = EDU_SUB && ((window.V2ALGO||{})[SUBJ]||{})[EDU_SUB];
  const ab = algo ? `<details class="algo-wrap" open><summary>🧭 답안 쓰는 순서 — 이 소단원 질문은 이렇게 써요</summary>${algoHtml(algo)}</details>` : '';
  if (!us.length) return ab + '<div class="empty">이 소단원은 아직 출제되지 않았어요. 이론서 탭에서 미출제 개념을 확인하세요.</div>';
  return ab + us.map(u => {
    const a = areaInfo(u.part.area), sn = subName(u.part.area, u.part.sub);
    return `<div class="card" id="c-${u.id}" style="border-left-color:${a.color}">
      <div class="card-head" onclick="toggleCard('${u.id}')"><div class="card-meta"><div class="tags">
        <span class="tag t-yr">${u.p.year}</span><span class="tag" style="background:${a.light};color:${a.color}">${esc(a.name)}${sn?' › '+esc(sn):''}</span><span class="tag t-pts">${u.part.pts}점</span>
      </div><div class="card-title">${fmt(u.part.title || u.part.q)}</div></div>
      <div class="chev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></div></div>
      <div class="card-body">
        <div class="prob-box"><div class="box-lbl">${u.p.year} 주제 ‘${esc(u.p.theme)}’</div>
          ${(u.part.cue||[]).length?`<div class="prob-text">${u.part.cue.map(c=>esc(c)).join('\n')}</div>`:''}
          <details class="fold"><summary><span class="fold-hint">지문 전체 보기</span></summary><div class="fold-body prob-text">${esc(u.p.problem)}</div></details>
        </div>
        <div class="sol">${partHtml(u.p, u.part, u.k, {review:REVIEW})}
          <div class="rel" style="margin-top:8px"><button onclick="jumpTo('${u.pid}')">${u.p.year} 문항 전체(서론·결론 포함) 보기</button></div></div>
      </div></div>`;
  }).join('');
};

// ── 인쇄 ──
function rubricHtml(p){ return p.rubric ? `<div class="pp-box pp-chk"><b>배점</b>${p.rubric.map(r=>`<div>${fmt(r)}</div>`).join('')}</div>` : ''; }
function partPrint(pt, k) {
  const a = areaInfo(pt.area), sn = subName(pt.area, pt.sub);
  return `<div class="pp-step"><div class="pp-st"><b>본론 ${k+1}</b> ${esc(a.name)}${sn?' › '+esc(sn):''} (${pt.pts}점)</div>
    <div class="pp-b"><b>요구</b> ${fmt(pt.q)}</div>
    ${(pt.cue||[]).length?`<div class="pp-why"><b>지문 단서</b> ${pt.cue.map(fmt).join(' / ')}</div>`:''}
    <div class="pp-b">${(pt.ans||[]).map(x=>`<div>${fmt(x)}</div>`).join('')}${pt.link?`<div><b>🔗</b> ${fmt(pt.link)}</div>`:''}</div>
    ${(pt.alts||[]).length?`<div class="pp-why"><b>✅ 이렇게 써도 정답</b>${pt.alts.map(x=>`<div>• <b>${fmt(x.n)}</b> ${fmt(x.a)}${x.w?` <i>(${fmt(x.w)})</i>`:''}</div>`).join('')}</div>`:''}
    ${pt.why?`<div class="pp-why"><b>왜?</b> ${fmt(pt.why)}</div>`:''}
    ${(pt.traps||[]).length?`<div class="pp-why"><b>⚠ 함정</b> ${pt.traps.map(fmt).join(' / ')}</div>`:''}</div>`;
}
window.eduPrint = function(mode) {
  const S = window.SUBJECTS[SUBJ];
  let root = document.getElementById('print-root');
  if (!root) { root = document.createElement('div'); root.id = 'print-root'; document.body.appendChild(root); }
  let html = '', title = '';
  if (CUR_VIEW === 'yq') {
    const ps = (window.yqList ? yqList(SUBJ) : []).filter(p => (!CUR_FCAT || p.cat===CUR_FCAT) && (!CUR_SUB || p.sub===CUR_SUB));
    if (!ps.length) { alert('인쇄할 문항이 없어요.'); return; }
    title = `교육학 예상문항 ${mode==='q'?'문제지':'답안지'} (${ps.length}문항)`;
    html = ps.map(p => { const pt = p.parts[0], a = areaInfo(pt.area), sn = subName(pt.area, pt.sub);
      return `<section class="pp-page"><div class="pp-head"><b>${esc(yqLabel(p))}</b><span>${esc(a.name)}${sn?' › '+esc(sn):''} · ${esc(p.kind)}</span><span>${pt.pts}점</span></div>
      <div class="pp-prob">${esc(p.problem)}</div>
      <div class="pp-b"><b>요구</b> ${fmt(pt.q)} <span style="color:#777">(연계 주제: ${esc(p.theme||'')})</span></div>
      ${mode==='q' ? '<div class="pp-space">답안</div>' : partPrint(pt, 0)}</section>`; }).join('');
  } else if (CUR_VIEW === 'year') {
    const ids = [...document.querySelectorAll('#content-area .card')].map(c=>c.id.replace(/^c-/,''));
    const ps = ids.map(id=>(S.problems||[]).find(p=>p.id===id)).filter(Boolean);
    if (!ps.length) { alert('인쇄할 문항이 없어요.'); return; }
    title = `교육학 ${mode==='q'?'문제지':'답안지'} (${ps.length}개년)`;
    html = ps.map(p => `<section class="pp-page"><div class="pp-head"><b>${p.year}학년도 교육학</b><span>주제: ${esc(p.theme||'')}</span><span>20점</span></div>
      <div class="pp-prob">${esc(p.problem)}</div>${p.figPrint||''}${rubricHtml(p)}
      ${mode==='q' ? '<div class="pp-space">답안</div>' : `${p.intro?`<div class="pp-box pp-idea"><b>서론</b> ${fmt(p.intro)}</div>`:''}${(p.parts||[]).map(partPrint).join('')}${p.outro?`<div class="pp-box pp-idea"><b>결론</b> ${fmt(p.outro)}</div>`:''}`}
    </section>`).join('');
  } else {
    const us = eduScope();
    if (!us.length) { alert('인쇄할 질문이 없어요.'); return; }
    const a = areaInfo(CUR_FCAT);
    title = `교육학 ${a.name}${EDU_SUB?' › '+subName(CUR_FCAT,EDU_SUB):''} ${mode==='q'?'문제지':'답안지'} (${us.length}개)`;
    const algo = EDU_SUB && ((window.V2ALGO||{})[SUBJ]||{})[EDU_SUB];
    html = (algo && mode!=='q' ? `<section class="pp-page"><h3 class="pp-h3">🧭 답안 쓰는 순서</h3>${algoHtml(algo)}</section>` : '') +
      us.map(u => `<section class="pp-page"><div class="pp-head"><b>${u.p.year} 본론 ${u.k+1}</b><span>주제: ${esc(u.p.theme||'')}</span><span>${u.part.pts}점</span></div>
        <div class="pp-prob">${(u.part.cue||[]).map(esc).join('\n')}</div>
        <div class="pp-b"><b>요구</b> ${fmt(u.part.q)}</div>
        ${mode==='q' ? '<div class="pp-space">답안</div>' : partPrint(u.part, u.k)}</section>`).join('');
  }
  root.innerHTML = `<div class="pp-cover">${esc(title)}</div>` + html;
  renderMath(root); fitPrint(root);
  document.body.classList.add('printing');
  const old = document.title; document.title = title;
  setTimeout(()=>{ window.print(); }, 300);
  window.addEventListener('afterprint', function done(){ document.body.classList.remove('printing'); document.title = old; window.removeEventListener('afterprint', done); });
};
})();

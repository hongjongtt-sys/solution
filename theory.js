// 이론서 탭: 과목 → 대단원 → 소단원 → 개념 카드(중복 없이) + 유형별 알고리즘 + 미출제 중요 개념
// 개념 카드는 기출 해설(v2)의 개념 카드에서 모으고, th-<과목>.js(window.THX)로 합치기·추가·보강한다.
(function(){
window.THX = window.THX || {};
const norm = s => String(s||'').replace(/\$[^$]*\$/g,'').replace(/[\s()（）·—\-–,:]/g,'').trim();

// 과목별 이론서 데이터 만들기 (한 번만 계산해서 캐시)
const CACHE = {};
window.theoryBook = function(subj) {
  if (CACHE[subj]) return CACHE[subj];
  const S = window.SUBJECTS[subj] || {}, C = (window.V2C||{})[subj] || {}, X = window.THX[subj] || {};
  const SUBS = (window.V2SUBS||{})[subj] || {};
  const merge = X.merge || {};
  const byName = {}; Object.keys(C).forEach(k => { byName[norm(C[k].name)] = k; });
  const cards = {};   // key → {key, card, uses:Set(id)}
  const resolve = c => {
    let k = Object.keys(C).find(k => C[k] === c) || byName[norm(c.name)];
    if (!k) { k = 'n:' + norm(c.name); if (!cards[k]) cards[k] = {key:k, card:c, uses:new Set()}; }
    while (merge[k]) k = merge[k];
    if (!cards[k]) cards[k] = {key:k, card:C[k] || c, uses:new Set()};
    return k;
  };
  // 문항 → 소단원
  const subOf = {}, order = [];
  Object.keys(SUBS).forEach(cat => SUBS[cat].forEach(([sid,name,ids]) => { order.push(cat+'/'+sid); ids.forEach(id => subOf[id] = cat+'/'+sid); }));
  // 먼저 C에 없는 문항 고유 카드를 이름으로 등록(합치기 대상이 될 수 있으므로)
  const U = theoryUnits(subj);
  U.forEach(p => (p.concepts||[]).forEach(c => {
    if (Object.keys(C).some(k => C[k] === c) || byName[norm(c.name)]) return;
    const k = 'n:' + norm(c.name); if (!cards[k]) cards[k] = {key:k, card:c, uses:new Set()};
  }));
  U.forEach(p => (p.concepts||[]).forEach(c => cards[resolve(c)].uses.add(p.id)));
  // 대표 소단원 = 가장 많이 쓰인 소단원 (같으면 앞 소단원), th 파일에서 지정 가능
  const home = {}, seeAlso = {};
  Object.values(cards).forEach(o => {
    const cnt = {};
    o.uses.forEach(id => { const s = subOf[id]; if (s) cnt[s] = (cnt[s]||0) + 1; });
    const subs = Object.keys(cnt).sort((a,b) => cnt[b]-cnt[a] || order.indexOf(a)-order.indexOf(b));
    const h = (X.home||{})[o.key] || subs[0];
    if (!h) return;
    home[o.key] = h;
    subs.filter(s => s !== h).forEach(s => (seeAlso[s] = seeAlso[s] || []).push(o.key));
  });
  // 미출제·묶음 카드 추가
  Object.keys(X.add||{}).forEach(s => (X.add[s]||[]).forEach(c => {
    const k = 'x:' + (c.k || norm(c.name));
    cards[k] = {key:k, card:c, uses:new Set(), extra:true}; home[k] = s;
  }));
  // 기존 카드 보강 (여러 공식 묶기 등)
  Object.keys(X.more||{}).forEach(k => { if (cards[k]) cards[k].card = Object.assign({}, cards[k].card, X.more[k]); });
  // 소단원별 목록
  const bySub = {};
  order.forEach(s => bySub[s] = {cards:[], see:(seeAlso[s]||[])});
  Object.keys(home).forEach(k => { const s = home[k]; if (bySub[s]) bySub[s].cards.push(k); });
  // 정렬: 기출에 많이 쓰인 카드 먼저, 미출제는 뒤
  order.forEach(s => bySub[s].cards.sort((a,b) => (!!cards[b].card.pin - !!cards[a].card.pin) || (!!cards[a].card.nk - !!cards[b].card.nk) || cards[b].uses.size - cards[a].uses.size));
  return CACHE[subj] = {cards, home, bySub, order, subName: s => { const [cat,sid] = s.split('/'); const r = (SUBS[cat]||[]).find(x=>x[0]===sid); return r ? r[1] : sid; }};
};

// 이론서가 보는 "문항 단위": 보통은 문항, 교육학은 하위 질문(본론)
function theoryUnits(subj) {
  const S = window.SUBJECTS[subj] || {};
  if (subj === '교육학' && window.eduUnits) {
    const VS = ((window.V2SUBS||{})[subj]) || {};
    return eduUnits().map(u => { let sub = null, subName = ''; Object.keys(VS).forEach(cat => VS[cat].forEach(([sid,name,ids]) => { if (ids.includes(u.id)) { sub = sid; subName = name; } }));
      const a = (window.EDU_AREAS||[]).find(x=>x.id===u.part.area) || {name:''};
      return {id:u.id, pid:u.pid, year:u.p.year, type:'교육학', concepts:u.part.concepts||[], cat:u.part.area, sub, subName, label:`${u.p.year} 본론${u.k+1} ${a.name}`}; });
  }
  return (S.problems||[]).map(p => ({id:p.id, pid:p.id, year:p.year, type:p.type, concepts:p.concepts||[], cat:p.cat, sub:p.sub, subName:p.subName}));
}
window.theoryUnits = theoryUnits;
function probLabel(p) { return p.label || `${p.year} ${/^전공/.test(p.type)?p.type.slice(2):p.type+' '}${p.id.replace(/^\d{4}[ab]/,'')}번`; }
function sortedUses(subj, o) {
  const U = theoryUnits(subj);
  return [...o.uses].map(id => U.find(p=>p.id===id)).filter(Boolean).sort((a,b)=>b.year-a.year || String(a.id).localeCompare(String(b.id)));
}
function waysHtml(c) {
  if (!c.ways || !c.ways.length) return '';
  return `<div class="th-ways"><div class="th-ways-h">🧮 여러 방법 한눈에</div>${c.ways.map(w=>`<div class="th-way"><div class="th-wn">${fmt(w.n)}</div><div class="th-wf">${splitF(w.f)}</div>${w.w?`<div class="th-ww"><b>언제?</b> ${fmt(w.w)}</div>`:''}</div>`).join('')}</div>`;
}
function splitF(f) {
  const parts = String(f||'').split(/\$\s*,\s*\$/);
  if (parts.length < 2) return fmt(f);
  return parts.map((p,i)=>`<span class="wl">${fmt((i?'$':'')+p+(i<parts.length-1?'$':''))}</span>`).join('');
}
function cardBody(c) {
  return `${c.easy?`<div class="cc-row"><span class="cc-k e">쉽게</span>${fmt(c.easy)}</div>`:''}
    ${c.formal?`<div class="cc-row"><span class="cc-k f">정확히</span>${fmt(c.formal)}</div>`:''}
    ${c.ex?`<div class="cc-row"><span class="cc-k x">예시</span>${fmt(c.ex)}</div>`:''}
    ${waysHtml(c)}
    ${c.tip?`<div class="cc-row"><span class="cc-k t">출제 포인트</span>${fmt(c.tip)}</div>`:''}
    ${typeof partsHtml==='function'?partsHtml(c):''}
    ${c.ref?`<div class="cc-row"><span class="cc-k r">📚 근거</span>${fmt(c.ref)}</div>`:''}`;
}

// ── 화면 ──
let TH_CAT = null, TH_SUB = null;
window.thReset = function(){ TH_CAT = null; TH_SUB = null; };
window.thNav = function() {
  const S = window.SUBJECTS[CUR_SUBJ], SUBS = (window.V2SUBS||{})[CUR_SUBJ] || {};
  const cats = Object.keys(SUBS);
  if (!cats.length) return `<div class="empty">이 과목은 아직 이론서가 없어요</div>`;
  const info = c => getCatInfo(c) || {name:c, color:'#555', light:'#eee'};
  const chip = (on, onclick, label, c) => `<button class="cb" style="${on?`background:${c?c.light:'var(--t1)'};color:${c?c.color:'#fff'};border-color:${c?c.color+'55':'var(--t1)'};font-weight:700`:''}" onclick="${onclick}">${label}</button>`;
  const B = theoryBook(CUR_SUBJ);
  const cnt = s => B.bySub[s] ? B.bySub[s].cards.length : 0;
  let h = `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(TH_CAT===null,'thSel(null,null)','전체')}${cats.map(c=>chip(TH_CAT===c,`thSel('${c}',null)`,esc(info(c).name),info(c))).join('')}</div></div>`;
  if (TH_CAT) h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(TH_SUB===null,`thSel('${TH_CAT}',null)`,'전체',info(TH_CAT))}${SUBS[TH_CAT].map(([sid,name])=>chip(TH_SUB===sid,`thSel('${TH_CAT}','${sid}')`,`${esc(name)} <span style="opacity:.7">카드 ${cnt(TH_CAT+'/'+sid)}</span>`,info(TH_CAT))).join('')}</div></div>`;
  h += `<div class="print-btns"><button onclick="printTheory()">🖨 이론서 인쇄 (보이는 범위)</button><button onclick="thOpenAll(true)">모두 펼치기</button><button onclick="thOpenAll(false)">모두 접기</button></div>`;
  return h;
};
window.thSel = function(cat, sub) { TH_CAT = cat; TH_SUB = sub; renderNav(); renderContent(); setTimeout(()=>renderMath(),80); window.scrollTo({top:0}); };
window.thOpenAll = function(on) { document.querySelectorAll('#content-area details.th-card').forEach(d=>d.open=on); setTimeout(()=>renderMath(),50); };
window.thScope = function() {
  const SUBS = (window.V2SUBS||{})[CUR_SUBJ] || {};
  const out = [];
  Object.keys(SUBS).forEach(cat => { if (TH_CAT && cat!==TH_CAT) return; SUBS[cat].forEach(([sid]) => { if (TH_SUB && sid!==TH_SUB) return; out.push(cat+'/'+sid); }); });
  return out;
};
window.thContent = function() {
  const B = theoryBook(CUR_SUBJ), subj = CUR_SUBJ;
  const scope = thScope();
  if (!scope.length) return '<div class="empty">이 과목은 아직 이론서가 없어요</div>';
  const nk = Object.values(B.cards).filter(o=>o.card.nk && scope.includes(B.home[o.key])).length;
  const head = `<div class="th-intro">📚 소단원마다 <b>개념 카드</b>(중복 없이 대표 단원 한 곳), <b>유형별 알고리즘</b>, <span class="th-nk">미출제</span> 중요 개념을 모았어요. 카드 아래 <b>기출 버튼</b>을 누르면 그 문항으로 가요.${nk?` 이 범위의 미출제 카드 ${nk}개.`:''}</div>`;
  return head + scope.map(s => {
    const [cat, sid] = s.split('/'), info = getCatInfo(cat) || {color:'#555', light:'#eee', name:cat};
    const algo = ((window.V2ALGO||{})[subj]||{})[sid];
    const sec = B.bySub[s] || {cards:[], see:[]};
    const S = window.SUBJECTS[subj], SUBS = window.V2SUBS[subj][cat].find(x=>x[0]===sid);
    const nprob = subj==='교육학' ? (SUBS[2]||[]).length : (SUBS[2]||[]).filter(id=>(S.problems||[]).some(p=>p.id===id)).length;
    const cardsHtml = sec.cards.map(k => {
      const o = B.cards[k], c = o.card, us = sortedUses(subj, o);
      const elsewhere = [...new Set(us.map(p=>p.sub && (p.cat+'/'+p.sub)).filter(x=>x && x!==s))];
      return `<details class="cc th-card" id="th-${cssId(k)}"><summary>${window.cardChk ? cardChk(subj+'|'+k) : ''}${c.nk?'<span class="th-nk">미출제</span>':''}${fmt(c.name)}${us.length?`<span class="th-n">기출 ${us.length}</span>`:''}</summary><div class="cc-body">
        ${cardBody(c)}
        ${us.length?`<div class="th-links"><span class="th-lk">📝 이 개념이 쓰인 기출</span><div class="rel">${us.map(p=>`<button onclick="jumpTo('${p.pid}')">${probLabel(p)}${p.sub&&(p.cat+'/'+p.sub)!==s?` · ${esc(p.subName||'')}`:''}</button>`).join('')}</div></div>`:''}
        ${(()=>{ const ys = window.yqFor ? yqFor(subj, k) : []; return ys.length?`<div class="th-links"><span class="th-lk">🎯 이 개념의 예상문항</span><div class="rel">${ys.map(q=>`<button onclick="jumpYQ('${q.id}')">${esc(yqLabel(q))} · ${esc(q.kind)}</button>`).join('')}</div></div>`:''; })()}
        ${elsewhere.length?`<div class="th-also">다른 소단원에서도 쓰여요: ${elsewhere.map(x=>`<button class="th-sub-btn" onclick="thSel('${x.split('/')[0]}','${x.split('/')[1]}')">${esc(B.subName(x))}</button>`).join(' ')}</div>`:''}
      </div></details>`;
    }).join('');
    const seeHtml = sec.see.length ? `<div class="th-see"><div class="th-lk">🔗 이 소단원에도 쓰이는 개념 (카드는 대표 단원에)</div>${sec.see.map(k=>{ const h = B.home[k]; return `<button class="th-sub-btn" onclick="thGo('${h}','${k}')">${fmt(B.cards[k].card.name)} <span style="opacity:.65">› ${esc(B.subName(h))}</span></button>`; }).join('')}</div>` : '';
    return `<div class="th-sec" style="border-left-color:${info.color}">
      <div class="th-sec-h"><span class="tag" style="background:${info.light};color:${info.color}">${esc(info.name)}</span><span class="th-sec-t">${esc(B.subName(s))}</span><span class="th-sec-n">기출 ${nprob}문항 · 카드 ${sec.cards.length}</span></div>
      ${algo?`<details class="algo-wrap" open><summary>🧭 유형별 알고리즘</summary>${algoHtml(algo)}</details>`:''}
      <div class="th-cards">${cardsHtml || '<div class="empty" style="padding:12px">대표 카드가 다른 단원에 있어요</div>'}</div>
      ${seeHtml}
    </div>`;
  }).join('');
};
function cssId(k) { return String(k).replace(/[^A-Za-z0-9_-]/g, c => '_' + c.charCodeAt(0).toString(16)); }
window.thGo = function(s, k) {
  const [cat, sid] = s.split('/');
  thSel(cat, sid);
  setTimeout(() => { const d = document.getElementById('th-' + cssId(k)); if (d) { d.open = true; renderMath(d); d.scrollIntoView({behavior:'smooth', block:'start'}); } }, 150);
};

// ── 인쇄 ──
window.printTheory = function() {
  const B = theoryBook(CUR_SUBJ), subj = CUR_SUBJ, scope = thScope();
  let root = document.getElementById('print-root');
  if (!root) { root = document.createElement('div'); root.id = 'print-root'; document.body.appendChild(root); }
  const title = `${subj} 이론서` + (TH_CAT ? ` · ${(getCatInfo(TH_CAT)||{}).name||TH_CAT}` : '') + (TH_SUB ? ` › ${B.subName(TH_CAT+'/'+TH_SUB)}` : '');
  root.innerHTML = `<div class="pp-cover">${esc(title)}</div>` + scope.map((s,i) => {
    const [cat, sid] = s.split('/');
    const algo = ((window.V2ALGO||{})[subj]||{})[sid];
    const sec = B.bySub[s] || {cards:[], see:[]};
    return `<section class="pp-page${i?'':' pp-first'}"><h2 class="pp-h2">${esc((getCatInfo(cat)||{}).name||cat)} › ${esc(B.subName(s))}</h2>
      ${algo?`<h3 class="pp-h3">🧭 유형별 알고리즘</h3>${algoHtml(algo)}`:''}
      ${sec.cards.length?`<h3 class="pp-h3">📘 개념 카드</h3>`:''}
      ${sec.cards.map(k => { const o = B.cards[k], c = o.card, us = sortedUses(subj, o);
        return `<div class="pp-cc"><div class="pp-ccn">${c.nk?'[미출제] ':''}${fmt(c.name)}</div>
          ${c.easy?`<div><b>쉽게</b> ${fmt(c.easy)}</div>`:''}${c.formal?`<div><b>정확히</b> ${fmt(c.formal)}</div>`:''}${c.ex?`<div><b>예시</b> ${fmt(c.ex)}</div>`:''}
          ${c.ways&&c.ways.length?`<div class="pp-ways">${c.ways.map(w=>`<div><b>• ${fmt(w.n)}</b> ${fmt(w.f)}${w.w?` <i>— ${fmt(w.w)}</i>`:''}</div>`).join('')}</div>`:''}
          ${c.tip?`<div><b>출제 포인트</b> ${fmt(c.tip)}</div>`:''}${c.ref?`<div><b>📚 근거</b> ${fmt(c.ref)}</div>`:''}${c.parts&&c.parts.length?`<div class="pp-ways">${c.parts.map(x=>`<div><b>• ${fmt(x.n)}</b> ${fmt(x.d)}</div>`).join('')}</div>`:''}
          ${us.length?`<div class="pp-meta">기출: ${us.map(probLabel).join(', ')}</div>`:''}</div>`; }).join('')}
      ${sec.see.length?`<div class="pp-meta">이 소단원에도 쓰이는 개념: ${sec.see.map(k=>`${fmt(B.cards[k].card.name)} (→ ${esc(B.subName(B.home[k]))})`).join(', ')}</div>`:''}
    </section>`;
  }).join('');
  renderMath(root); fitPrint(root);
  document.body.classList.add('printing');
  const old = document.title; document.title = title;
  setTimeout(()=>{ window.print(); }, 300);
  window.addEventListener('afterprint', function done(){ document.body.classList.remove('printing'); document.title = old; window.removeEventListener('afterprint', done); });
};
})();

// 예상 탭 — 과목별·소단원별 예상문항 (기출과 같은 해설 형식, 강좌 문제가 아닌 새 출제)
// 데이터: yq-<과목>.js 가 window.YQ[과목] = [ {cat, sub, kind, pts, cards:[미출제 카드 키], ...v2 해설 필드} ] 로 넣는다.
(function(){
window.YQ = window.YQ || {};
const CACHE = {};
function thCard(subj, key) {
  const add = ((window.THX||{})[subj]||{}).add || {};
  for (const s in add) { const c = (add[s]||[]).find(c => c.k === key); if (c) return c; }
  const C = (window.V2C||{})[subj] || {};
  return C[key] || null;
}
window.yqList = function(subj) {
  if (CACHE[subj]) return CACHE[subj];
  const raw = window.YQ[subj] || [], SUBS = (window.V2SUBS||{})[subj] || {};
  const order = []; Object.keys(SUBS).forEach(cat => SUBS[cat].forEach(([sid,name]) => order.push([cat, sid, name])));
  const out = [];
  order.forEach(([cat, sid, name]) => {
    raw.filter(p => p.cat===cat && p.sub===sid).forEach((p, i) => {
      const extra = (p.cards||[]).map(k => thCard(subj, k)).filter(Boolean);
      const seen = new Set((p.concepts||[]).filter(Boolean).map(c=>c.name));
      out.push(Object.assign({}, p, {
        yq:true, v2:true, year:'예상', type: p.kind==='기입형' ? '기입' : '서술', subName:name,
        id: p.id || `yq-${cat}-${sid}-${i+1}`, no: out.length + 1,
        concepts: (p.concepts||[]).filter(Boolean).concat(extra.filter(c => !seen.has(c.name)))
      }));
    });
  });
  return CACHE[subj] = out;
};
window.yqLabel = p => `예상 ${p.no}`;
// 이론서 카드 키(k) → 그 카드를 다룬 예상문항
window.yqFor = function(subj, key) {
  const k = String(key).replace(/^x:/, '');
  return yqList(subj).filter(p => (p.cards||[]).includes(k));
};

window.yqNav = function() {
  const S = window.SUBJECTS[CUR_SUBJ], L = yqList(CUR_SUBJ);
  const cats = S.categories || [];
  const pr = `<div class="print-btns"><button onclick="printSheet('q')">🖨 문제지 (답안 공간)</button><button onclick="printSheet('s')">🖨 문제 + 풀이</button></div>`;
  if (!L.length) return '';
  const n = (c, s) => L.filter(p => p.cat===c && (!s || p.sub===s)).length;
  const chip = (on, click, label, info) => `<button class="cb" style="${on?`background:${info?info.light:'var(--t1)'};color:${info?info.color:'#fff'};border-color:${info?info.color+'55':'var(--t1)'};font-weight:700`:''}" onclick="${click}">${label}</button>`;
  let h = `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(CUR_FCAT===null,'yqSel(null,null)','전체 <span style="opacity:.7">'+L.length+'</span>')}${cats.map(c=>chip(CUR_FCAT===c.id,`yqSel('${c.id}',null)`,`${esc(c.name)} <span style="opacity:.7">${n(c.id)}</span>`,c)).join('')}</div></div>`;
  if (CUR_FCAT) {
    const info = getCatInfo(CUR_FCAT), subs = ((window.V2SUBS||{})[CUR_SUBJ]||{})[CUR_FCAT] || [];
    h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(CUR_SUB===null,`yqSel('${CUR_FCAT}',null)`,'전체',info)}${subs.map(([sid,name])=>chip(CUR_SUB===sid,`yqSel('${CUR_FCAT}','${sid}')`,`${esc(name)} <span style="opacity:.7">${n(CUR_FCAT,sid)}</span>`,info)).join('')}</div></div>`;
  }
  return h + pr;
};
window.yqSel = function(cat, sub) { CUR_FCAT = cat; CUR_SUB = sub; renderNav(); renderContent(); setTimeout(()=>renderMath(),80); window.scrollTo({top:0}); };

window.yqContent = function() {
  const L = yqList(CUR_SUBJ);
  if (!L.length) return `<div class="empty">이 과목 예상문항은 아직 준비 중이에요</div>`;
  const ps = L.filter(p => (!CUR_FCAT || p.cat===CUR_FCAT) && (!CUR_SUB || p.sub===CUR_SUB));
  const intro = `<div class="th-intro">🎯 기출에 아직 안 나왔지만 나올 만한 개념과 빈출 개념의 변형으로 <b>새로 출제</b>한 문항이에요. 기출과 같은 형식의 해설을 접어 두었어요. 위의 버튼으로 <b>문제지</b>(답안 공간)나 <b>문제 + 풀이</b>를 인쇄할 수 있어요.</div>`;
  let h = intro, last = '';
  ps.forEach(p => {
    const key = p.cat + '/' + p.sub;
    if (key !== last) {
      last = key;
      const info = getCatInfo(p.cat) || {color:'#555', light:'#eee', name:p.cat};
      const algo = ((window.V2ALGO||{})[CUR_SUBJ]||{})[p.sub];
      h += `<div class="yr-sec"><span class="yr-sec-yr" style="font-size:15px">${esc(info.name)} › ${esc(p.subName)}</span><span class="yr-sec-line"></span><span class="yr-sec-cnt">${ps.filter(q=>q.cat===p.cat&&q.sub===p.sub).length}문항</span></div>`;
      if (algo && CUR_SUB) h += `<details class="algo-wrap"><summary>🧭 유형별 알고리즘 — 이 소단원 문제는 이렇게 풀어요</summary>${algoHtml(algo)}</details>`;
    }
    h += cardHtml(p);
  });
  return h;
};
window.jumpYQ = function(id) {
  const p = yqList(CUR_SUBJ).find(q => q.id===id); if (!p) return;
  CUR_VIEW = 'yq'; CUR_FCAT = p.cat; CUR_SUB = p.sub;
  document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('on', b.dataset.v==='yq'));
  render();
  setTimeout(() => { const el = document.getElementById('c-'+id); if (!el) return; if (!el.classList.contains('open')) toggleCard(id); el.scrollIntoView({behavior:'smooth', block:'start'}); }, 150);
};
})();

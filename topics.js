// 주제노트 탭 — 교육학 옆. 주제마다 접어 두고, 펼칠 때 수식을 그린다. 주제별 인쇄(문제만 / 해답 포함 / 전체)
(function(){
const KEY = '__topic';
const list = () => window.TOPICS || [];
const OPEN = {};

function tagHtml(t) { return t.tags.map(g => `<span class="tn-tag">${esc(g)}</span>`).join(''); }
function topicHtml(t) {
  return `<details class="tn-topic" id="tnt-${t.id}" ${OPEN[t.id]?'open':''} ontoggle="tnToggle('${t.id}',this)">
    <summary><div class="tn-sum"><div class="tn-tt">📓 ${esc(t.title)}</div><div class="tn-meta">${tagHtml(t)}</div><div class="tn-desc">${esc(t.desc)}</div></div></summary>
    <div class="tn-pr"><span>🖨 이 주제 인쇄</span><button onclick="tnPrint('${t.id}','q')">문제만</button><button onclick="tnPrint('${t.id}','s')">해답 포함</button><button onclick="tnPrint('${t.id}','all')">전체</button></div>
    <div class="tn-body" data-id="${t.id}">${OPEN[t.id] ? t.body : ''}</div></details>`;
}
function contentHtml() {
  const L = list();
  return `<div class="th-intro">📓 과목에 상관없이 궁금한 주제를 처음부터 끝까지 따라가는 학습 노트예요. 제목을 누르면 펼쳐져요. 예제 풀이는 한 번 더 접혀 있으니 먼저 풀어 보고 펼치세요. 노트 속 🔗는 이론서 소단원과 기출 문항으로 이어져요.</div>`
    + (L.length ? L.map(topicHtml).join('') : '<div class="empty">아직 주제가 없어요</div>');
}
function linkHtml(subs) {
  const SUBS = (window.V2SUBS||{})['현대대수학'] || {};
  return subs.split(' ').map(cs => {
    const [cat, sid] = cs.split('/'); const row = (SUBS[cat]||[]).find(r => r[0] === sid); if (!row) return '';
    const pids = row[2] || [];
    return `<div class="tn-lk">🔗 <a onclick="tnTheory('현대대수학','${cat}','${sid}')">이론서 › ${esc(row[1])}</a>${pids.length ? ` · 관련 기출 ${pids.map(id => `<a class="tn-pid" onclick="tnProb('현대대수학','${id}')">${esc(id.replace(/^20(\d\d)([ab]?)/,"'$1$2 "))}</a>`).join(' ')}` : ''}</div>`;
  }).join('');
}
function fill(el) {
  el.querySelectorAll('.tn-link').forEach(x => { x.innerHTML = linkHtml(x.dataset.subs); });
  renderMath(el);
}
window.tnToggle = function(id, d) {
  OPEN[id] = d.open;
  const b = d.querySelector('.tn-body');
  if (d.open && !b.dataset.done) { const t = list().find(x => x.id === id); b.innerHTML = t.body; b.dataset.done = '1'; fill(b); }
};
window.tnJump = function(tid, x) { const el = document.getElementById(`tn-${tid}-${x}`); if (el) el.scrollIntoView({behavior:'smooth', block:'start'}); };
function subjBtn(subj) { return [...document.querySelectorAll('.subj-btn')].find(b => (b.getAttribute('onclick')||'').includes(`selSubj('${subj}'`)); }
window.tnTheory = function(subj, cat, sid) {
  selSubj(subj, subjBtn(subj)); CUR_VIEW = 'theory';
  document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('on', b.dataset.v === 'theory'));
  if (window.thSel) thSel(cat, sid); else render();
  window.scrollTo({top:0});
};
window.tnProb = function(subj, id) {
  selSubj(subj, subjBtn(subj)); CUR_VIEW = 'year';
  document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('on', b.dataset.v === 'year'));
  CUR_YEAR = null; CUR_CAT = null; render(); if (window.jumpTo) jumpTo(id);
};

// ── 인쇄 ──
window.tnPrint = function(id, mode) {
  const t = list().find(x => x.id === id); if (!t) return;
  const src = document.createElement('div'); src.innerHTML = t.body;
  src.querySelectorAll('.tn-link').forEach(x => x.remove());
  let html = '';
  if (mode === 'all') {
    src.querySelectorAll('.toc').forEach(x => x.remove());
    src.querySelectorAll('details').forEach(d => d.setAttribute('open', ''));
    html = src.innerHTML;
  } else {
    let h2 = '', h3 = '', n = 0;
    [...src.children].forEach(el => {
      if (el.tagName === 'H2') { h2 = el.outerHTML; return; }
      if (el.tagName === 'H3') { h3 = el.outerHTML; return; }
      if (!el.classList.contains('ex')) return;
      if (h2) { html += h2; h2 = ''; }
      if (h3) { html += h3; h3 = ''; }
      n++;
      const c = el.cloneNode(true);
      if (mode === 'q') { c.querySelectorAll('details,.half,.trap').forEach(x => x.remove()); c.insertAdjacentHTML('beforeend', '<div class="tn-space"></div>'); }
      else c.querySelectorAll('details').forEach(d => d.setAttribute('open', ''));
      html += c.outerHTML;
    });
  }
  const head = `<div class="tn-ph"><b>${esc(t.title)}</b> — ${mode === 'q' ? '예제 문제' : mode === 's' ? '예제 문제와 해답' : '노트 전체'}</div>`;
  let root = document.getElementById('print-root'); if (!root) { root = document.createElement('div'); root.id = 'print-root'; document.body.appendChild(root); }
  root.innerHTML = `<div class="tn-body tn-print">${head}${html}</div>`;
  renderMath(root);
  document.body.classList.add('printing');
  const old = document.title; document.title = `주제노트 ${t.title} ${mode === 'q' ? '문제만' : mode === 's' ? '해답 포함' : '전체'}`;
  setTimeout(() => window.print(), 500);
  window.addEventListener('afterprint', function done(){ document.body.classList.remove('printing'); document.title = old; window.removeEventListener('afterprint', done); });
};

// ── 기존 화면과 연결: 교육학 탭 바로 뒤에 '주제노트' ──
function tnRender() {
  document.getElementById('nav-area').innerHTML = '';
  document.getElementById('content-area').innerHTML = contentHtml();
  document.querySelectorAll('.tn-topic[open] .tn-body').forEach(b => { b.dataset.done = '1'; fill(b); });
}
const _sel = window.selSubj, _render = window.render, _rc = window.renderContent, _print = window.printSheet;
window.selSubj = function(key, btn) {
  const vb = document.querySelector('.view-bar');
  if (key !== KEY) { if (vb) vb.style.display = ''; return _sel(key, btn); }
  CUR_SUBJ = KEY;
  if (vb) vb.style.display = 'none';
  document.querySelectorAll('.subj-btn').forEach(b => b.classList.remove('on'));
  if (btn) btn.classList.add('on');
  document.getElementById('hdr-cnt').textContent = `주제노트 ${list().length}개 · 과목 상관없이 주제별 학습`;
  tnRender();
};
window.render = function() { if (CUR_SUBJ === KEY) return tnRender(); return _render(); };
window.renderContent = function() { if (CUR_SUBJ === KEY) return tnRender(); return _rc(); };
window.printSheet = function(mode) { if (CUR_SUBJ === KEY) return; return _print(mode); };
document.addEventListener('DOMContentLoaded', () => {
  const edu = subjBtn('교육학'), btn = `<button class="subj-btn" onclick="selSubj('${KEY}',this)">📓 주제노트</button>`;
  if (edu) edu.insertAdjacentHTML('afterend', btn);
  else { const tabs = document.getElementById('subj-tabs'); if (tabs) tabs.insertAdjacentHTML('beforeend', btn); }
});

const css = document.createElement('style');
css.textContent = `
.tn-topic{margin:10px 14px;border:1px solid var(--b1);border-radius:12px;background:#fff;overflow:hidden}
.tn-topic>summary{list-style:none;cursor:pointer;padding:12px 14px;display:block}
.tn-topic>summary::-webkit-details-marker{display:none}
.tn-topic>summary::before{content:'▶';float:right;font-size:11px;color:var(--t3);margin-top:3px}
.tn-topic[open]>summary::before{content:'▼'}
.tn-tt{font-size:15px;font-weight:700;color:var(--t1);padding-right:18px}
.tn-meta{margin-top:5px}.tn-tag{display:inline-block;font-size:11px;font-weight:600;color:#6b3f8f;background:#f3ecf8;border-radius:9px;padding:1px 8px;margin-right:4px}
.tn-desc{font-size:12px;color:var(--t3);margin-top:5px;line-height:1.6}
.tn-pr{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 14px;border-top:1px solid var(--b1);background:var(--s1);font-size:12px;color:var(--t2)}
.tn-pr span{font-weight:700;margin-right:2px}
.tn-pr button{font-family:inherit;font-size:12px;padding:5px 10px;border:1px solid var(--b2);border-radius:14px;background:#fff;color:var(--t1);cursor:pointer}
.tn-body{padding:2px 14px 16px;font-size:14px;line-height:1.8;color:#2b2622;word-break:keep-all;overflow-wrap:break-word}
.tn-body h2{font-size:16.5px;margin:26px 0 10px;padding:8px 12px;background:#2b2622;color:#fff;border-radius:10px}
.tn-body h3{font-size:15px;margin:22px 0 8px;padding-bottom:5px;border-bottom:2px solid #e4dccd}
.tn-body h4{font-size:14px;margin:14px 0 6px}
.tn-body p{margin:8px 0}
.tn-body .mut{color:#7a6f62}
.tn-body .toc{background:#fbf8f2;border:1px solid #e4dccd;border-radius:12px;padding:10px 14px;font-size:13.5px;margin:12px 0}
.tn-body .toc a{color:#2f5d8a;text-decoration:none;cursor:pointer}.tn-body .toc ol{margin:4px 0;padding-left:20px}
.tn-body .ladder{display:flex;flex-direction:column;margin:10px 0}
.tn-body .ladder div{background:#fffdf8;border:1.5px solid #2f6b4f;border-radius:10px;padding:7px 12px;font-size:13px}
.tn-body .ladder span{text-align:center;color:#2f6b4f;font-size:12px;line-height:1.3}
.tn-body .thm{background:#f1f5fa;border-left:4px solid #2f5d8a;border-radius:8px;padding:9px 12px;margin:10px 0}
.tn-body .thm>b:first-child{color:#2f5d8a}
.tn-body .alg{background:#f2f7f3;border-left:4px solid #2f6b4f;border-radius:8px;padding:9px 12px;margin:10px 0}
.tn-body .alg>b:first-child{color:#2f6b4f}.tn-body .alg ol,.tn-body .thm ol{margin:4px 0;padding-left:20px}
.tn-body .ex{background:#fffdf8;border:1px solid #e4dccd;border-radius:12px;padding:11px 13px;margin:12px 0}
.tn-body .ex .q{font-weight:600}
.tn-body .ex .q .k{display:inline-block;font-size:11px;font-weight:700;color:#fff;background:#9a5b13;border-radius:8px;padding:0 7px;margin-right:6px}
.tn-body .ex .q .k.s{background:#6b3f8f}
.tn-body details{margin-top:8px}
.tn-body details>summary{cursor:pointer;font-size:13px;font-weight:700;color:#2f5d8a;list-style:none}
.tn-body details>summary::-webkit-details-marker{display:none}
.tn-body details>summary::before{content:"▶ ";font-size:10px}.tn-body details[open]>summary::before{content:"▼ "}
.tn-body .sol{border-top:1px dashed #e4dccd;margin-top:6px;padding-top:6px}
.tn-body .half{background:#fff7e6;border-radius:8px;padding:6px 10px;margin-top:8px;font-size:13px}.tn-body .half b{color:#9a5b13}
.tn-body .trap{background:#fbeeee;border-radius:8px;padding:6px 10px;margin-top:6px;font-size:13px}.tn-body .trap b{color:#b23a48}
.tn-body table{width:100%;border-collapse:collapse;font-size:13px;margin:8px 0;background:#fff}
.tn-body th,.tn-body td{border:1px solid #e4dccd;padding:5px 6px;vertical-align:top;text-align:left}.tn-body th{background:#efe7d8}
.tn-body .fig{background:#fffdf8;border:1px solid #e4dccd;border-radius:12px;padding:8px;margin:10px 0;text-align:center}
.tn-body .fig svg{max-width:100%;height:auto}.tn-body .fig .cap{font-size:12px;color:#7a6f62}
.tn-body .katex{white-space:nowrap}.tn-body td .katex{white-space:normal}
.tn-body .katex-display{overflow:visible;margin:.5em 0}.tn-body .katex-display>.katex{white-space:normal}
.tn-link{margin:-2px 0 8px}.tn-lk{font-size:12px;color:var(--t2);line-height:1.8}
.tn-lk a{color:#2f5d8a;cursor:pointer;text-decoration:underline}.tn-lk a.tn-pid{text-decoration:none;background:#eef3f9;border-radius:8px;padding:0 6px;margin-right:2px;white-space:nowrap}
.tn-ph{font-size:13pt;margin-bottom:4mm;padding-bottom:2mm;border-bottom:1.5px solid #000}
.tn-space{height:48mm}
@media print{
  .tn-print{padding:0;font-size:10.5pt;line-height:1.7;color:#000}
  .tn-print .ex,.tn-print .thm,.tn-print .alg,.tn-print .fig{break-inside:avoid}
  .tn-print h2{break-before:page;background:none;color:#000;border:1.5px solid #000;padding:4px 10px}
  .tn-print h2:first-of-type{break-before:auto}
  .tn-print h3{break-after:avoid}
  .tn-print details>summary{display:none}
  .tn-print .ex{background:#fff}
}
`;
document.head.appendChild(css);
})();

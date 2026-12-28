// 🧑‍🏫 2차 수업실연 탭 — 기출·예상·실전 타이머·지도안·패턴·시험 정보·설정
(function(){
const KEY = '__demo';
const L = () => window.DEMO || [];
const byId = id => L().find(q => q.id === id);
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
const store = () => window.planStore || {get:(s,k)=>lsGet('dm_'+s+'_'+k,null), set:(s,k,v)=>lsSet('dm_'+s+'_'+k,v)};
const OPT = () => Object.assign({mode:'jd', jmin:60, prep:20, demo:20, auto:true}, lsGet('demo_opt', {}));
const GRADES = ['중1','중2','중3','고1'], AREAS = ['수와 연산','변화와 관계','도형과 측정','자료와 가능성'];
const TB = {'실연':['t-a','실연'], '지도안':['t-b','지도안'], '공통':['','공통']};
let VT = 'year', FG = null, FA = null, FK = null, TIMER = null;

const areaOf = q => AREAS.find(a => (q.area||'').includes(a)) || (q.area||'').includes('문자와 식') && '변화와 관계' || '수와 연산';
const label = q => `${q.year==='예상'?'예상':q.year} ${q.grade} ${q.topic}`;
const gradedConds = (q, withJd) => q.conds.map((c,i) => ({c, i})).filter(x => x.c.t !== '지도안' || withJd);
const useJd = q => q.kind === '지도안' || (OPT().mode === 'jd' && q.conds.some(c => c.t === '지도안'));

// ── 채점 ──
const MK = [['ok','충족'],['weak','부족'],['miss','누락']];
const ATT = ['시선·목소리·자신감','발문 → 기다림 → 피드백','학생 참여·상호작용','판서 구조·가독성','시간 안에 마무리'];
const AK = [['g','좋음'],['m','보통'],['b','아쉬움']];
function rec(id) { return store().get('demo', id) || {}; }
function scoreOf(q, m) { const L2 = gradedConds(q, useJd(q)); const n = L2.length; const s = L2.reduce((a,x) => a + ({ok:2,weak:1,miss:0}[m[x.i]] ?? 0), 0); return {n, s, max:n*2, done:L2.filter(x=>m[x.i]).length, ok:L2.filter(x=>m[x.i]==='ok').length, weak:L2.filter(x=>m[x.i]==='weak').length, miss:L2.filter(x=>m[x.i]==='miss').length}; }
function gradeBox(q) {
  const r = rec(q.id), m = r.m || {}, a = r.a || {}, sc = scoreOf(q, m), h = r.h || [];
  const bar = gradedConds(q, useJd(q)).map(x => `<i class="${m[x.i]||''}"></i>`).join('');
  return `<div class="ivg" id="dmg-${q.id}" onclick="event.stopPropagation()">
    <div class="ivg-h">🎯 조건별 채점</div>
    <div class="ivg-t">조건 ${sc.n}개 중 ${sc.done}개 채점 · 충족 ${sc.ok} <span class="pc-n">${sc.s}/${sc.max}점</span></div><div class="ivbar">${bar}</div>
    ${gradedConds(q, useJd(q)).map(({c,i}) => `<div class="ivi"><div class="ivi-n"><b>${i+1}</b> <span class="tag ${TB[c.t][0]}" style="font-size:10px">${TB[c.t][1]}</span> ${esc(c.tx)}${(c.subs||[]).length?`<div class="ivi-c">${c.subs.map(s=>'· '+esc(s)).join('<br>')}</div>`:''}${window.ivwAiWhy ? ivwAiWhy(q.id,i) : ''}</div>
      <div class="ivi-b">${MK.map(([k,t]) => `<button class="ivm ${k}${m[i]===k?' on':''}" onclick="demoMark('${q.id}',${i},'${k}')">${t}</button>`).join('')}</div></div>`).join('')}
    <div class="dm-att"><div class="ivg-h" style="font-size:12.5px">🙋 수업 태도 (점수엔 안 들어가요)</div>${ATT.map((t,i) => `<div class="dm-ar"><span>${t}</span><span>${AK.map(([k,n]) => `<button class="ivm ${k==='g'?'ok':k==='m'?'weak':'miss'}${a[i]===k?' on':''}" onclick="demoAtt('${q.id}',${i},'${k}')">${n}</button>`).join('')}</span></div>`).join('')}</div>
    <div class="ivg-f"><button class="pbtn sm0" onclick="demoReset('${q.id}')">↺ 다시 실연하고 채점</button><button class="pbtn pri sm0" onclick="demoApply('${q.id}')">이 결과로 ○△× 기록</button></div>
    ${h.length ? `<div class="ivh">지난 기록: ${h.map(x => `${x.d.slice(5).replace('-','/')} <b>${x.s}/${x.max}</b>`).join(' → ')}</div>` : ''}
    <div class="ivg-n">충족 = 조건이 요구한 장면을 실연에서 분명히 보여 줌 · 부족 = 했지만 학생 활동·발문·정당화가 약함 · 누락 = 안 함. 모두 충족이면 ○, 누락이 있으면 ×, 그 밖은 △. ${useJd(q)?'지도안 조건도 채점해요.':'지도안 조건은 ⚙ 설정에서 지도안 지역을 고르면 채점에 들어가요.'}</div>
  </div>`;
}
function redrawG(id) { const el = document.getElementById('dmg-'+id), q = byId(id); if (el && q) el.outerHTML = gradeBox(q); }
function today() { const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function saveM(id, m, a) {
  const q = byId(id), r = rec(id), sc = scoreOf(q, m); let h = r.h || [];
  if (sc.done === sc.n && sc.n) { h = h.filter(x => x.d !== today()); h.push({d:today(), s:sc.s, max:sc.max}); h = h.slice(-10); }
  store().set('demo', id, {m, a: a || r.a || {}, h, t:Date.now()});
}
window.demoMark = function(id, i, k) { const r = rec(id), m = Object.assign({}, r.m); m[i] = m[i] === k ? undefined : k; if (!m[i]) delete m[i]; saveM(id, m); redrawG(id); };
window.demoAtt = function(id, i, k) { const r = rec(id), a = Object.assign({}, r.a); a[i] = a[i] === k ? undefined : k; if (!a[i]) delete a[i]; store().set('demo', id, Object.assign({}, r, {a, t:Date.now()})); redrawG(id); };
window.demoSetMarks = function(id, m) { saveM(id, m); redrawG(id); };
window.demoReset = function(id) { if (!confirm('이 문제의 조건별 채점을 지울까요? (지난 기록은 남아요)')) return; const r = rec(id); store().set('demo', id, {m:{}, a:{}, h:r.h||[], t:Date.now()}); redrawG(id); };
window.demoApply = function(id) {
  const q = byId(id), sc = scoreOf(q, rec(id).m || {});
  if (sc.done < sc.n) { alert(`아직 채점하지 않은 조건이 ${sc.n-sc.done}개 있어요`); return; }
  const r = sc.ok === sc.n ? 'o' : sc.miss ? 'x' : 't';
  if (window.planGrade) planGrade('실연|'+id, r); else alert('기록했어요');
  if (window.gradeBar) { const g = document.querySelector('#c-'+id+' .gbar'); if (g) g.outerHTML = gradeBar('실연|'+id); }
};

// ── AI 채점·녹음 연결 (ivw-voice.js) ──
const strip = s => String(s||'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'');
window.demoVQ = function(id) {
  const q = byId(id); if (!q) return null;
  const L2 = q.conds.map((c,i) => ({n:`조건 ${i+1} [${c.t}]`, ck: c.tx + (c.subs ? ' / ' + c.subs.join(' / ') : ''), ex:'', skip: c.t === '지도안' && !useJd(q)}));
  return {id, demo:true, kind:'실연', text: `${q.grade} ${q.unit||q.topic} 수업실연 (${q.time})\n` + q.mats.map(m => `[${m.h}] ${strip(m.html)}`).join('\n'), ask:'수업실연 조건을 모두 충족하는 실연', items: L2};
};

// ── 타이머 ──
function tleft() { if (!TIMER) return 0; return TIMER.run ? Math.max(0, TIMER.left - (Date.now()-TIMER.t0)/1000) : TIMER.left; }
function tfmt(s) { s = Math.ceil(s); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
const PH = {jd:'지도안 작성', prep:'수업 구상', demo:'수업실연', end:'끝 — 조건별로 채점하세요'};
function phases(q) { return useJd(q) ? ['jd','prep','demo'] : ['prep','demo']; }
function phMin(q, p) { const o = OPT(); return p === 'jd' ? (q.jmin || o.jmin) : p === 'prep' ? o.prep : o.demo; }
window.demoStart = function(id) {
  const q = byId(id); if (!q) return; const p = phases(q)[0];
  if (window.ivwRecStop) ivwRecStop();
  TIMER = {ref:id, phase:p, left:phMin(q,p)*60, run:true, t0:Date.now()};
  demoRender(); setTimeout(() => { const el = document.getElementById('c-'+id); if (el) { el.classList.add('open'); renderMath(el); el.scrollIntoView({block:'start'}); window.scrollBy(0,-70); } }, 60);
};
window.demoToggle = function() { if (!TIMER) return; if (TIMER.run) { TIMER.left = tleft(); TIMER.run = false; } else if (TIMER.left > 0) { TIMER.t0 = Date.now(); TIMER.run = true; } tdraw(); };
window.demoNext = function() {
  if (!TIMER) return; const q = byId(TIMER.ref), P = phases(q), i = P.indexOf(TIMER.phase);
  if (i >= 0 && i < P.length-1) { TIMER.phase = P[i+1]; TIMER.left = phMin(q, TIMER.phase)*60; TIMER.run = true; TIMER.t0 = Date.now(); if (TIMER.phase === 'demo' && OPT().auto && window.ivwRecStart) setTimeout(() => ivwRecStart(q.id), 150); }
  else { TIMER.phase = 'end'; TIMER.run = false; TIMER.left = 0; if (window.ivwRecStop) ivwRecStop(); }
  demoRender();
};
window.demoStop = function() { if (TIMER && TIMER.phase === 'demo' && window.ivwRecStop) ivwRecStop(); TIMER = null; demoRender(); };
function tdraw() {
  const el = document.getElementById('dm-time'); if (!el || !TIMER) return;
  const l = tleft();
  el.textContent = TIMER.phase === 'end' ? '끝' : tfmt(l);
  el.className = 'iv-time' + ((TIMER.phase === 'demo' ? l <= 180 : l <= 60) && TIMER.phase !== 'end' ? ' low' : '');
  const n = document.getElementById('dm-tnote'); if (n) n.textContent = TIMER.phase === 'demo' && l <= 180 && l > 0 ? '3분 남음 — 정리로 넘어가세요' : '';
  const b = document.getElementById('dm-tbtn'); if (b) b.textContent = TIMER.run ? '일시정지' : '계속';
  if (TIMER.run && l <= 0) { TIMER.run = false; TIMER.left = 0; try { navigator.vibrate && navigator.vibrate(300); } catch(e){} demoNext(); }
}
setInterval(() => { if (TIMER && TIMER.run && CUR_SUBJ === KEY) tdraw(); }, 500);
function timerBar() {
  if (!TIMER) return '';
  const q = byId(TIMER.ref), P = phases(q), i = P.indexOf(TIMER.phase);
  const nextLbl = TIMER.phase === 'jd' ? '작성 끝 → 구상 ▶' : TIMER.phase === 'prep' ? '평가실 입장 ▶' : '실연 끝 ■';
  return `<div class="iv-tbar dm-tbar ${TIMER.phase}"><div><div class="iv-ph">${esc(label(q))} · ${PH[TIMER.phase]}${i>=0?` (${i+1}/${P.length})`:''} <span id="dm-tnote" class="dm-tnote"></span></div><span class="iv-time" id="dm-time">--:--</span></div>
    <div class="iv-tb">${TIMER.phase!=='end'?`<button class="pbtn" id="dm-tbtn" onclick="demoToggle()">일시정지</button><button class="pbtn pri" onclick="demoNext()">${nextLbl}</button>`:''}<button class="pbtn" onclick="demoStop()">닫기</button></div></div>`;
}

// ── 카드 ──
function envTable(q) {
  const rows = [['대상', q.grade+' 학생'], ['수업시간', q.time], ['단원', q.unit||q.topic], ['학생 수', q.n], ['장소·형태', [q.place,q.form].filter(Boolean).join(' · ')], ['기자재', q.media], ['평가', q.eval]].filter(r => r[1]);
  return `<table class="dm-env">${rows.map(([a,b]) => `<tr><th>${a}</th><td>${esc(b)}</td></tr>`).join('')}</table>`;
}
function condList(q, ph) {
  return `<ol class="dm-conds">${q.conds.map((c,i) => `<li class="${c.t==='지도안'&&!useJd(q)?'dm-off':''}"><span class="tag ${TB[c.t][0]}">${TB[c.t][1]}</span> ${esc(c.tx)}${(c.subs||[]).length?`<ul>${c.subs.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}</li>`).join('')}</ol>`;
}
function jdBox(q) {
  const L2 = q.conds.map((c,i) => ({c,i})).filter(x => x.c.t === '지도안'); if (!L2.length || !useJd(q)) return '';
  return `<details class="dm-jd"${L2.some(x=>lsGet('dm_jd_'+q.id+'_'+x.i,''))?' open':''} onclick="event.stopPropagation()"><summary>📝 지도안 작성 칸 (이 기기에만 저장 · 출력해서 손으로 써도 돼요)</summary>${L2.map(({c,i}) => `<div class="dm-jdi"><div class="dm-jdh"><b>조건 ${i+1}</b> ${esc(c.tx)}</div><textarea class="pin" rows="5" placeholder="단계 / 교사 활동 / 학생 활동 / 시간 / 자료·유의점" oninput="try{localStorage.setItem('dm_jd_${q.id}_${i}',JSON.stringify(this.value))}catch(e){}">${esc(lsGet('dm_jd_'+q.id+'_'+i,''))}</textarea></div>`).join('')}</details>`;
}
// 판서 그림: "F: v x0 x1 y0 y1; axes; fn x*x-1 -2 2; seg …" (수학 좌표, 명령은 ;로 구분, 끝에 !y !p !b 로 색)
function boardFig(spec) {
  const C = window.__dpPrint ? {w:'#222', y:'#b06d00', p:'#c2185b', b:'#1565c0', g:'#2e7d32'} : {w:'#f4f1e6', y:'#ffd966', p:'#ff9ec7', b:'#8fd3ff', g:'#9be59b'};
  const cmds = spec.split(';').map(s => s.trim()).filter(Boolean);
  let x0=-5,x1=5,y0=-5,y1=5, out='';
  const v0 = cmds[0] && cmds[0].split(/\s+/);
  if (v0 && v0[0]==='v') { [x0,x1,y0,y1] = v0.slice(1,5).map(Number); cmds.shift(); }
  const W = 240, k = W/(x1-x0), H = Math.round((y1-y0)*k);
  const X = x => ((x-x0)*k).toFixed(1), Y = y => ((y1-y)*k).toFixed(1);
  const col = t => { const m = t.match(/!(\w)$/); return m ? [C[m[1]]||C.w, t.slice(0,-2).trim()] : [C.w, t]; };
  const T = (x,y,s,c,anc) => `<text x="${X(x)}" y="${Y(y)}" fill="${c}" font-size="12" text-anchor="${anc||'start'}" font-style="italic">${esc(s)}</text>`;
  cmds.forEach(raw => {
    const [c, t] = col(raw); const w = t.split(/\s+/), op = w[0], n = w.slice(1).map(Number);
    const dash = / d$/.test(t) ? ' stroke-dasharray="4 3"' : '';
    if (op==='axes') { out += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" stroke="${C.w}" stroke-width="1" opacity=".75" marker-end="url(#ah)"/><line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}" stroke="${C.w}" stroke-width="1" opacity=".75" marker-end="url(#ah)"/>`
        + `<text x="${W-9}" y="${(+Y(0)-6).toFixed(1)}" fill="${C.w}" font-size="12" font-style="italic" text-anchor="end">x</text><text x="${(+X(0)+6).toFixed(1)}" y="11" fill="${C.w}" font-size="12" font-style="italic">y</text><text x="${(+X(0)-4).toFixed(1)}" y="${(+Y(0)+13).toFixed(1)}" fill="${C.w}" font-size="11" font-style="italic" text-anchor="end">O</text>`; }
    else if (op==='fn') { const ex = w[1]; const a = isNaN(n[1])?x0:n[1], b = isNaN(n[2])?x1:n[2];
      let f; try { f = new Function('x', 'with(Math){return '+ex+'}'); } catch(e) { return; }
      let d='', pen=false; for (let i=0;i<=160;i++){ const x=a+(b-a)*i/160, y=f(x); if(!isFinite(y)||y<y0-2||y>y1+2){pen=false;continue;} d+=(pen?'L':'M')+X(x)+' '+Y(y)+' '; pen=true; }
      out += `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.8"${dash}/>`; }
    else if (op==='seg') out += `<line x1="${X(n[0])}" y1="${Y(n[1])}" x2="${X(n[2])}" y2="${Y(n[3])}" stroke="${c}" stroke-width="1.6"${dash}/>`;
    else if (op==='ln') { const [ax,ay,bx,by]=n, dx=bx-ax, dy=by-ay, L=4*(x1-x0+y1-y0); out += `<line x1="${X(ax-dx*L)}" y1="${Y(ay-dy*L)}" x2="${X(ax+dx*L)}" y2="${Y(ay+dy*L)}" stroke="${c}" stroke-width="1.6"${dash}/>`; }
    else if (op==='poly') { const pts=[]; for(let i=0;i+1<n.length;i+=2) if(!isNaN(n[i+1])) pts.push(X(n[i])+','+Y(n[i+1])); out += `<polygon points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="1.6"${dash}/>`; }
    else if (op==='circ') out += `<circle cx="${X(n[0])}" cy="${Y(n[1])}" r="${(n[2]*k).toFixed(1)}" fill="none" stroke="${c}" stroke-width="1.6"${dash}/>`;
    else if (op==='arc') { const [cx,cy,r,a0,a1]=n, R=r*k, p=a=>[ (cx-x0)*k+R*Math.cos(a*Math.PI/180), (y1-cy)*k-R*Math.sin(a*Math.PI/180)];
      const [sx,sy]=p(a0), [ex,ey]=p(a1); out += `<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} A${R.toFixed(1)} ${R.toFixed(1)} 0 ${Math.abs(a1-a0)>180?1:0} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${c}" stroke-width="1.3"/>`; }
    else if (op==='pt') { const lb = w.slice(3).join(' '); out += `<circle cx="${X(n[0])}" cy="${Y(n[1])}" r="2.8" fill="${c}"/>` + (lb ? `<text x="${(+X(n[0])+5).toFixed(1)}" y="${(+Y(n[1])-5).toFixed(1)}" fill="${c}" font-size="12">${esc(lb)}</text>` : ''); }
    else if (op==='tx') { const s2 = w.slice(3).join(' '); out += `<text x="${X(n[0])}" y="${Y(n[1])}" fill="${c}" font-size="12">${esc(s2)}</text>`; }
  });
  return `<svg class="dp-fig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="${C.w}" opacity=".75"/></marker></defs>${out}</svg>`;
}
window.demoBoardFig = boardFig;
function planHtml(q, bare) {
  const src = (window.DEMO_PLAN||{})[q.id]; if (!src) return '';
  let h = '', open = false, head = '', bd = null;
  const flush = () => { if (bd) { h += `<div class="dp-bd"><div class="dp-bdl">🧾 판서</div><div class="dp-bdb"><div class="dp-bdt">${bd.t.join('')}</div>${bd.f.length?`<div class="dp-bdf">${bd.f.join('')}</div>`:''}</div></div>`; bd = null; } };
  const close = () => { flush(); if (open) { h += '</div>'; open = false; } };
  src.split('\n').forEach(line => {
    const L = line.trim(); if (!L) return;
    let m;
    if ((m = L.match(/^(성취|유의)[:：]\s*(.*)$/))) { head += `<div class="dp-cur"><b>${m[1]==='성취'?'성취기준':'유의점'}</b> ${esc(m[2])}</div>`; return; }
    if ((m = L.match(/^([BF])[:：]\s*(.*)$/))) { bd = bd || {t:[], f:[]};
      if (m[1]==='F') { bd.f.push(boardFig(m[2])); return; }
      const t2 = m[2]; if (/^\|.*\|$/.test(t2)) { const cells = t2.slice(1,-1).split('|').map(c => `<td>${esc(c.trim())}</td>`).join(''), last = bd.t[bd.t.length-1];
        if (last && last.startsWith('<table')) bd.t[bd.t.length-1] = last.replace('</table>', `<tr>${cells}</tr></table>`); else bd.t.push(`<table class="dp-bt"><tr>${cells}</tr></table>`); return; }
      bd.t.push(`<div>${esc(t2)}</div>`); return; }
    flush();
    if (L.startsWith('## ')) { close(); const [nm, mn, cd] = L.slice(3).split('|').map(s => s.trim());
      h += `<div class="dp-st"><div class="dp-h"><b>${esc(nm)}</b>${mn && mn !== '0' ? `<span class="dp-min">${esc(mn)}분</span>` : ''}${cd ? `<span class="dp-cd">${esc(cd)}</span>` : ''}</div>`; open = true; return; }
    if ((m = L.match(/^Q \[([^\]]+)\]\s*(.*)$/))) { h += `<div class="dp-q"><span class="dp-tag">${esc(m[1])}</span>🗣 ${esc(m[2])}</div>`; return; }
    if ((m = L.match(/^A(!?)\s+(.*)$/))) { const ix = m[2].indexOf(' → '), st = ix < 0 ? m[2] : m[2].slice(0, ix), rp = ix < 0 ? '' : m[2].slice(ix + 3); h += `<div class="dp-a${m[1]?' dp-wrong':''}">${m[1]?'👦 (오답) ':'👦 '}${esc(st)}${rp?`<div class="dp-r">→ 교사: ${esc(rp.replace(/^"|"$/g,''))}</div>`:''}</div>`; return; }
    if ((m = L.match(/^([^:：]{1,8})[:：]\s*(.*)$/))) { h += `<div class="dp-k"><b>${esc(m[1])}</b> ${esc(m[2])}</div>`; return; }
    h += `<div class="dp-k">${esc(L)}</div>`;
  });
  close();
  if (bare) return (head?`<div class="dp-curs">${head}</div>`:'') + h;
  return `<details class="fold iv-fold dp-fold"><summary><span class="fold-h">📄 실연 구상</span><span class="fold-hint">단계별 자료·발문·판서 · 바로 보기</span></summary><div class="fold-body">${head?`<div class="dp-curs">${head}</div>`:''}${h}<div class="iv-note">🗣 꼬리표는 발문의 근거(폴리아 단계·개념·반례 등), 👦는 학생 예상 답, 🧾는 그 단계까지 칠판에 쓰는 내용이에요. 실연에서는 학생 답을 되받아 말하며 이어 가세요. 성취기준·유의점은 2022 개정 수학과 교육과정 원문이에요.</div></div></details>`;
}
window.demoPlanHtml = q => planHtml(q);
function helpHtml(q) {
  const tot = q.flow.reduce((a,f) => a + (f[1]||0), 0);
  return `<details class="fold iv-fold"><summary><span class="fold-h">🧭 수업 흐름${tot?` (${tot}분 배분)`:''}</span><span class="fold-hint">예시</span></summary><div class="fold-body">
      ${tot ? `<div class="dm-tl">${q.flow.map(f => `<i style="flex:${f[1]||1}"><b>${esc(f[0])}</b>${f[1]?f[1]+'분':''}</i>`).join('')}</div>` : ''}
      <ol class="iv-flow">${q.flow.map(f => `<li><b>${esc(f[0])}${f[1]?` (${f[1]}분)`:''}</b> ${esc(f[2])}</li>`).join('')}</ol></div></details>`;
}
function helpRest(q) {
  return `<details class="fold iv-fold"><summary><span class="fold-h">💬 핵심 발문</span><span class="fold-hint">${q.asks.length}개</span></summary><div class="fold-body"><ul class="dm-ul">${q.asks.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div></details>
    <div class="list-box lb-trap"><div class="v2-lbl">⚠ 오류·오개념 분석</div><ul>${q.traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="iv-note">흐름·발문은 이 앱에서 만든 예시예요. 지도서와 교육과정의 유의점으로 바꿔 자기 수업으로 만드세요.</div>`;
}
function qCard(q, open) {
  const ph = TIMER && TIMER.ref === q.id ? TIMER.phase : null;
  const hideHelp = ph === 'jd' || ph === 'prep' || ph === 'demo';
  const memoK = 'dm_memo_'+q.id, vq = window.demoVQ(q.id);
  return `<div class="card iv-card${open?' open':''}" id="c-${q.id}" style="border-left-color:${q.kind==='지도안'?'#6a3d9a':'#1a6b40'}">
  <div class="card-head" onclick="toggleCard('${q.id}')"><div class="card-meta"><div class="tags">
    <span class="tag ${q.year==='예상'?'t-yq':'t-yr'}">${q.year==='예상'?'🎯 예상':q.year}</span><span class="tag">${esc(q.grade)}</span><span class="tag">${esc(areaOf(q))}</span><span class="tag ${q.kind==='지도안'?'t-b':'t-a'}">${q.kind==='지도안'?'지도안+실연':'실연'}</span><span class="tag t-pts">조건 ${q.conds.length}</span></div>
    <div class="card-title">${esc(q.topic)} <span class="dm-sub">${esc(q.time)}</span></div>${window.gradeBar ? gradeBar('실연|'+q.id) : ''}</div>
    <div class="chev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></div></div>
  <div class="card-body">
    ${q.why ? `<div class="iv-basis" style="display:block"><b>📌 출제 이유</b> ${esc(q.why)}</div>` : ''}
    ${q.gd ? `<details class="dm-gd" onclick="event.stopPropagation()"><summary>📘 지도서 포인트</summary><ul>${q.gd.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
    <div class="prob-box"><div class="box-lbl">[${q.kind==='지도안'?'지도안 조건 및 유의사항':'실연 조건 및 유의사항'}]</div>${condList(q, ph)}</div>
    <div class="prob-box"><div class="box-lbl">[교수·학습 조건]</div>${envTable(q)}</div>
    ${q.mats.map(m => `<div class="prob-box dm-mat"><div class="box-lbl">[${esc(m.h)}]</div><div class="prob-text">${m.html}</div></div>`).join('')}
    <div class="iv-acts"><button class="pbtn pri" onclick="demoStart('${q.id}')">⏱ 이 문제 연습 (${phases(q).map(p=>PH[p]+' '+phMin(q,p)+'분').join(' → ')})</button> <button class="pbtn" onclick="demoPrint('${q.id}','q')">🖨 문제지·구상지</button> <button class="pbtn" onclick="demoPrint('${q.id}','s')">🖨 실연 구상</button></div>
    ${jdBox(q)}
    <details class="iv-memo"${lsGet(memoK,'')?' open':''} onclick="event.stopPropagation()"><summary>🗒 구상 메모 (이 기기에만 저장)</summary><textarea class="pin" rows="5" placeholder="흐름·발문·판서를 키워드로" oninput="try{localStorage.setItem('${memoK}',JSON.stringify(this.value))}catch(e){}">${esc(lsGet(memoK,''))}</textarea></details>
    ${ph !== 'jd' && ph !== 'prep' && window.ivwVoiceBox ? ivwVoiceBox(vq) : ''}
    ${ph === 'jd' || ph === 'prep' || ph === 'demo' ? '' : gradeBox(q)}
    ${hideHelp ? `<div class="iv-hide">🧭 흐름·발문·오류 분석은 연습이 끝나면 보여요</div>` : helpHtml(q)}
    ${planHtml(q)}
    ${hideHelp ? '' : helpRest(q)}
  </div></div>`;
}

// ── 화면 ──
const TABS = [['year','📅 기출'],['yq','🎯 예상'],['run','⏱ 실전'],['jd','📝 지도안'],['unit','📚 단원 노트'],['frame','🧭 패턴'],['info','📋 시험 정보'],['opt','⚙ 설정']];
function chip(on, click, lbl) { return `<button class="cb" style="${on?'background:var(--t1);color:#fff;border-color:var(--t1);font-weight:700':''}" onclick="${String(click).replace(/"/g,'&quot;')}">${lbl}</button>`; }
const pass = q => (FG===null||q.grade===FG) && (FA===null||areaOf(q)===FA) && (FK===null||q.kind===FK);
function filters() {
  return `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(FG===null,'demoF("g",null)','전체 학년')}${GRADES.map(g=>chip(FG===g,`demoF("g","${g}")`,g)).join('')}</div></div>
    <div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${chip(FA===null,'demoF("a",null)','전체 영역')}${AREAS.map(a=>chip(FA===a,`demoF("a","${a}")`,a)).join('')}</div></div>
    ${VT==='yq'?`<div class="cat-bar"><div class="cat-inner">${chip(FK===null,'demoF("k",null)','전체')}${chip(FK==='실연','demoF("k","실연")','실연')}${chip(FK==='지도안','demoF("k","지도안")','지도안+실연')}</div></div>`:''}`;
}
function navHtml() {
  let h = `<div class="plan-tabs">${TABS.map(([id,n]) => `<button class="plan-tab${VT===id?' on':''}" onclick="demoTab('${id}')">${n}</button>`).join('')}</div>`;
  if (VT === 'year' || VT === 'yq') h += filters();
  return h + timerBar();
}
function listHtml(qs) { return qs.map(q => qCard(q, TIMER && TIMER.ref === q.id)).join('') || '<div class="empty">조건에 맞는 문제가 없어요</div>'; }
function contentHtml() {
  const o = OPT();
  if (VT === 'year') { const qs = L().filter(q => q.src==='기출' && pass(q)).sort((a,b)=>(b.year-a.year)||(a.kind>b.kind?1:-1));
    return `<div class="th-intro">📅 평가원 공동 출제 수업실연 기출(2015~2025)을 조건·자료는 살려 새로 정리했어요. 지금 설정: <b>${o.mode==='jd'?'지도안 작성 + 수업실연':'수업실연만'}</b> (⚙ 설정에서 변경). 카드를 펼쳐 <b>⏱ 연습</b> → 실연 → <b>조건별 채점</b> → <b>○△× 기록</b>. 2025는 지도안형 문제지도 따로 있어요.</div><div class="iv-cnt">${qs.length}문제</div><div class="print-btns"><button onclick="demoPrintList('q')">🖨 문제지</button><button onclick="demoPrintList('s')">🖨 실연 구상</button></div>` + listHtml(qs); }
  if (VT === 'yq') { const qs = L().filter(q => q.src==='예상' && pass(q));
    return `<div class="th-intro">🎯 2022 개정 교육과정에서 새로 들어오거나 옮겨진 단원(행렬, 고1 경우의 수, 중2 피타고라스 등)과 최근 조건 경향(오류 수정, 공학도구, 정당화, 두 풀이)으로 <b>새로 출제</b>한 문제예요. 펼치면 📌 출제 이유가 보여요.</div><div class="iv-cnt">${qs.length}문제</div><div class="print-btns"><button onclick="demoPrintList('q')">🖨 문제지</button><button onclick="demoPrintList('s')">🖨 실연 구상</button></div>` + listHtml(qs); }
  if (VT === 'run') return runHtml();
  if (VT === 'jd') return jdHtml();
  if (VT === 'unit') return unitHtml();
  if (VT === 'frame') return frameHtml();
  if (VT === 'info') return infoHtml();
  if (VT === 'opt') return optHtml();
  return '';
}
function runHtml() {
  const g = id => { const r = window.planStore && planStore.get('grades', '실연|'+id); return r && r.r; };
  const all = L(), undone = all.filter(q => !g(q.id)), wrong = all.filter(q => ['x','t'].includes(g(q.id)));
  let h = `<div class="th-intro">⏱ 실제 시험처럼 문제를 모르는 상태에서 시작해요. 지금 설정: <b>${OPT().mode==='jd'?'지도안 '+OPT().jmin+'분 → ':''}구상 ${OPT().prep}분 → 실연 ${OPT().demo}분</b>. 시작하면 해당 문제가 펼쳐지고 흐름·발문은 끝날 때까지 가려져요.</div>`;
  h += `<div class="pcard"><div class="pc-h">무작위로 뽑기</div><div class="dm-run">
    <button class="pbtn pri wide" onclick="demoRand('all')">🎲 전체에서 (${all.length})</button>
    <button class="pbtn wide" onclick="demoRand('기출')">📅 기출에서</button>
    <button class="pbtn wide" onclick="demoRand('예상')">🎯 예상에서</button>
    <button class="pbtn wide" onclick="demoRand('undone')" ${undone.length?'':'disabled'}>🆕 아직 안 한 문제 (${undone.length})</button>
    <button class="pbtn wide" onclick="demoRand('wrong')" ${wrong.length?'':'disabled'}>🔁 △·× 다시 (${wrong.length})</button></div>
    <div class="pc-note">스터디라면: 문제지·구상지를 출력해 나눠 주고, 실연자는 이 화면 타이머만 켜 두세요.</div></div>`;
  h += `<div class="pcard"><div class="pc-h">골라서 연습</div>${all.map(q => `<div class="dm-pick" onclick="demoStart('${q.id}');demoTab('${q.src==='기출'?'year':'yq'}')"><span>${q.year==='예상'?'🎯':q.year} · ${esc(q.grade)} · ${esc(q.topic)}${q.kind==='지도안'?' (지도안)':''}</span><span class="mut">${g(q.id)?{o:'○',t:'△',x:'×'}[g(q.id)]:''}</span></div>`).join('')}</div>`;
  return h;
}
function jdHtml() {
  const G = window.DEMO_JGUIDE || {}, js = L().filter(q => q.kind === '지도안'), wj = L().filter(q => q.kind !== '지도안' && q.conds.some(c => c.t === '지도안'));
  let h = `<div class="th-intro">📝 지도안 지역은 지도안을 먼저 쓰고(책 예시 60분) 그 흐름으로 구상·실연해요. 작성 칸에 써 두면 이 기기에 저장되고, 🎙 AI 채점에도 들어가요.</div>`;
  h += `<div class="pcard"><div class="pc-h">작성 규칙</div><ul class="iv-ul">${(G.rules||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
  h += `<div class="pcard"><div class="pc-h">지도안 칸 구성</div><table class="dm-env">${(G.form||[]).map(([a,b])=>`<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</table></div>`;
  h += `<div class="pcard"><div class="pc-h">잘 쓰는 법</div><ul class="iv-ul">${(G.tips||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
  h += `<div class="pcard"><div class="pc-h">지도안형 문제 (${js.length})</div>${js.map(q => `<div class="dm-pick" onclick="demoGo('${q.id}')"><span>${q.year==='예상'?'🎯 예상':q.year} · ${esc(q.grade)} · ${esc(q.topic)}</span><span class="mut">펼치기 ▶</span></div>`).join('')}</div>`;
  h += `<div class="pcard"><div class="pc-h">지도안 조건이 섞인 실연 기출 (${wj.length})</div><div class="pc-note">⚙ 설정에서 '지도안 작성 + 수업실연'을 고르면 이 문제들도 지도안 작성 칸과 지도안 단계 타이머가 켜져요.</div>${wj.map(q => `<div class="dm-pick" onclick="demoGo('${q.id}')"><span>${q.year} · ${esc(q.grade)} · ${esc(q.topic)}</span><span class="mut">지도안 조건 ${q.conds.filter(c=>c.t==='지도안').length}</span></div>`).join('')}</div>`;
  return h;
}
let UB = 0;
function unitHtml() {
  const U = window.DEMO_UNITS || []; if (!U.length) return '<div class="empty">단원 노트가 없어요</div>';
  const B = U[UB] || U[0];
  let h = `<div class="th-intro">📚 교과서별 단원마다 <b>지도 포인트·도입 아이디어·흔한 오개념</b>을 정리했어요. 구상할 때 "이 단원에서 꼭 말해야 할 것"을 빠르게 떠올리는 용도예요. 🔗가 있으면 관련 기출·예상 문제로 가요.</div>`;
  h += `<div class="cat-bar"><div class="cat-inner" style="flex-wrap:wrap">${U.map((b,i) => chip(UB===i, `demoUB(${i})`, esc(b.book))).join('')}</div></div>`;
  h += `<div class="pc-note" style="margin:4px 16px">${esc(B.src)}</div>`;
  h += B.units.map(u => `<details class="pcard dm-un"><summary><b>${esc(u.u)}</b>${u.link?` <span class="dm-lk" onclick="event.preventDefault();event.stopPropagation();demoGo('${u.link}')">🔗 ${esc(((byId(u.link)||{}).year==='예상'?'예상':((byId(u.link)||{}).year||'')))} 문제</span>`:''}</summary>
    <div class="dm-unb"><div><b>지도 포인트</b><ul>${u.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <div><b>도입 아이디어</b> ${esc(u.intro)}</div>
    <div class="dm-mis"><b>흔한 오개념</b> ${u.mis.map(x=>esc(x)).join(' / ')}</div></div></details>`).join('');
  h += `<div class="pc-note" style="margin:8px 16px">${esc(window.DEMO_UNITS_NOTE||'')}</div>`;
  return h;
}
window.demoUB = function(i) { UB = i; demoRender(); };
function frameHtml() {
  const T = window.DEMO_TREND || [], P = window.DEMO_PATTERNS || [], F = window.DEMO_FRAME || [];
  const cg = {}, ca = {}; T.forEach(r => { cg[r[1]] = (cg[r[1]]||0)+1; ca[r[2]] = (ca[r[2]]||0)+1; });
  let h = `<div class="th-intro">🧭 2011~2025 평가원 공동 출제 흐름과 자주 나온 조건 유형, 수업 흐름 틀이에요. 중1~고1에서 고르게 나오고, 최근엔 블록타임제·공학도구·오류 수정·정당화가 거의 매년 들어가요.</div>`;
  h += `<div class="pcard"><div class="pc-h">학년·영역별 출제 횟수 <span class="pc-n">2011~2025, 15회</span></div><div class="dm-stat">${GRADES.map(g => `<div><b>${cg[g]||0}</b><span>${g}</span></div>`).join('')}</div><div class="dm-stat">${AREAS.map(a => `<div><b>${ca[a]||0}</b><span>${a}</span></div>`).join('')}</div></div>`;
  h += `<div class="pcard"><div class="pc-h">연도별 출제</div><table class="ptab dm-tr"><tr><th>연도</th><th>학년</th><th>주제</th><th>특징</th></tr>${T.map(r => { const q = L().find(x => x.year === r[0] && x.kind === '실연'); return `<tr ${q?`onclick="demoGo('${q.id}')"`:'style="cursor:default"'}><td>${r[0]}</td><td>${r[1]}</td><td class="tl">${esc(r[3])}<div class="mut">${esc(r[2])}</div></td><td class="tl">${esc(r[4])}</td></tr>`; }).join('')}</table><div class="pc-note">2015~2025는 누르면 그 기출로 가요. 2011~2014는 요약만 있어요.</div></div>`;
  h += `<div class="pcard"><div class="pc-h">자주 나온 조건과 대응 틀</div>${P.map(p => `<details class="dm-pat"><summary><b>${esc(p.k)}</b> <span class="pc-n">${p.n}회 이상</span></summary><div>${esc(p.how)}</div><div class="mut">예: ${esc(p.ex)}</div></details>`).join('')}</div>`;
  h += `<div class="pcard"><div class="pc-h">수업 흐름 만능틀</div>${F.map(f => `<div class="dm-fr"><b>${esc(f.s)}</b><ul>${f.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  return h;
}
function infoHtml() {
  const I = window.DEMO_INFO || {};
  return `<div class="th-intro">📋 응시 지역(대전·충남·세종) 수업실연 진행 방식이에요.</div>
    <div class="pcard"><div class="pc-h">시험 구조</div><table class="dm-env">${(I.rows||[]).map(([a,b])=>`<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</table></div>
    <div class="pcard"><div class="pc-h">준비물</div><ul class="iv-ul">${(I.prep||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="pc-note">${esc(I.note||'')}</div></div>`;
}
function optHtml() {
  const o = OPT();
  return `<div class="pcard"><div class="pc-h">⏱ 내 지역 방식과 시간</div>
    <div class="ivs-r"><label><input type="radio" name="dmm" ${o.mode==='jd'?'checked':''} onchange="demoOpt('mode','jd')"> 지도안 작성 + 수업실연</label><br><label><input type="radio" name="dmm" ${o.mode==='no'?'checked':''} onchange="demoOpt('mode','no')"> 수업실연만 (비지도안)</label></div>
    <div class="ivs-r">지도안 <input class="pin dm-num" type="number" min="10" value="${o.jmin}" onchange="demoOpt('jmin',this.value)"> 분 · 구상 <input class="pin dm-num" type="number" min="5" value="${o.prep}" onchange="demoOpt('prep',this.value)"> 분 · 실연 <input class="pin dm-num" type="number" min="5" value="${o.demo}" onchange="demoOpt('demo',this.value)"> 분</div>
    <div class="ivs-r"><label><input type="checkbox" ${o.auto?'checked':''} onchange="demoOpt('auto',this.checked)"> 실연이 시작되면 자동으로 녹음·받아쓰기</label></div>
    <div class="pc-note">책 기준 지도안 지역: 지도안 60분 → 구상 20분 → 실연 20분 / 비지도안: 구상 20분 → 실연 20분(지역에 따라 15·25분). 대전·충남·세종은 2차 시행계획 공고(1차 합격 발표 때)로 꼭 확인하세요.</div></div>
    ${window.ivwVoiceSettings ? ivwVoiceSettings() : ''}`;
}
window.demoOpt = function(k, v) { const o = OPT(); o[k] = (k==='mode'||k==='auto') ? v : Math.max(1, +v || o[k]); lsSet('demo_opt', o); if (k === 'mode') demoRender(); };
window.demoF = function(k, v) { if (k==='g') FG = v; else if (k==='a') FA = v; else FK = v; demoRender(); };
window.demoTab = function(v) { VT = v; demoRender(); window.scrollTo({top:0}); };
window.demoRand = function(kind) {
  const g = id => { const r = window.planStore && planStore.get('grades', '실연|'+id); return r && r.r; };
  let P = L(); if (kind === '기출' || kind === '예상') P = P.filter(q => q.src === kind); else if (kind === 'undone') P = P.filter(q => !g(q.id)); else if (kind === 'wrong') P = P.filter(q => ['x','t'].includes(g(q.id)));
  if (!P.length) return; const q = P[Math.floor(Math.random()*P.length)];
  VT = q.src === '기출' ? 'year' : 'yq'; FG = FA = FK = null; demoStart(q.id);
};
window.demoGo = function(id) {
  const q = byId(id); if (!q) return;
  if (CUR_SUBJ !== KEY) { const b = [...document.querySelectorAll('.subj-btn')].find(b => (b.getAttribute('onclick')||'').includes(`'${KEY}'`)); selSubj(KEY, b); }
  VT = q.src === '기출' ? 'year' : 'yq'; FG = FA = FK = null; demoRender();
  setTimeout(() => { const el = document.getElementById('c-'+id); if (!el) return; el.classList.add('open'); renderMath(el); el.scrollIntoView({behavior:'smooth', block:'start'}); }, 120);
};
window.demoRender = function() {
  const y = window.scrollY, ca = document.getElementById('content-area');
  document.getElementById('nav-area').innerHTML = navHtml();
  ca.innerHTML = contentHtml();
  ca.querySelectorAll('.iv-card.open').forEach(c => renderMath(c));
  document.body.classList.toggle('has-tbar', !!TIMER);
  tdraw(); window.scrollTo(0, y);
};

// ── 인쇄: 문제지 + 구상지 ──
function sheetPage(q, first) {
  return `<section class="pp-page${first?' pp-first':''}"><div class="dm-pt">${q.year==='예상'?'예상 문제':q.year+'학년도 기출 (재구성)'}<br><b>수학 교수·학습 수업실연 문제지${q.kind==='지도안'?'(지도안)':''}</b></div>
    <div class="pp-box"><b>[${q.kind==='지도안'?'지도안':'실연'} 조건 및 유의사항]</b>${condList(q)}</div>
    <div class="pp-box"><b>[교수·학습 조건]</b>${envTable(q)}</div>
    ${q.mats.map(m => `<div class="pp-box"><b>[${esc(m.h)}]</b><div>${m.html}</div></div>`).join('')}</section>`;
}
function blankPages(q) {
  return `${useJd(q) ? `<section class="pp-page"><div class="dm-pt"><b>지도안 작성 (초안)</b></div><table class="dm-jdt"><tr><th style="width:12%">단계</th><th>교수·학습 활동 (교사 / 학생)</th><th style="width:9%">시간</th><th style="width:20%">자료 및 유의점</th></tr>${q.conds.filter(c=>c.t==='지도안').map(c => `<tr><td></td><td><div class="mut" style="font-size:9pt">${esc(c.tx)}</div><div style="height:38mm"></div></td><td></td><td></td></tr>`).join('')}</table></section>` : ''}
    <section class="pp-page"><div class="dm-pt"><b>수업실연 구상지</b> — ${esc(q.topic)}</div><table class="dm-jdt"><tr><th style="width:14%">단계</th><th>흐름·발문</th><th style="width:26%">판서</th></tr>${['도입','전개','전개','정리'].map(s => `<tr><td>${s}</td><td style="height:44mm"></td><td></td></tr>`).join('')}</table><div class="mut" style="margin-top:4mm;font-size:9pt">조건 체크: ${q.conds.map((c,i)=>`□${i+1}`).join(' ')}</div></section>`;
}
function planPage(q) {
  const tot = q.flow.reduce((a,f) => a + (f[1]||0), 0);
  const flow = `<div class="pp-dflow"><b>🧭 수업 흐름${tot?` (${tot}분)`:''}</b> ${q.flow.map(f => `<span>${esc(f[0])}${f[1]?` ${f[1]}분`:''}</span>`).join(' → ')}</div>`;
  const body = window.DEMO_PLAN && DEMO_PLAN[q.id] ? planHtml(q, true) : `<ol>${q.flow.map(f => `<li><b>${esc(f[0])}</b> ${esc(f[2])}</li>`).join('')}</ol>`;
  const traps = q.traps && q.traps.length ? `<div class="pp-box pp-dtrap"><b>⚠ 오류·오개념 분석</b><ul>${q.traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : '';
  return `<section class="pp-page pp-dplan"><div class="dm-pt"><b>실연 구상</b> — ${esc(label(q))}</div>${flow}${body}${traps}</section>`;
}
function doPrint(html, title) {
  let root = document.getElementById('print-root'); if (!root) { root = document.createElement('div'); root.id = 'print-root'; document.body.appendChild(root); }
  root.innerHTML = html;
  renderMath(root);
  document.body.classList.add('printing');
  const old = document.title; document.title = title;
  setTimeout(() => window.print(), 500);
  window.addEventListener('afterprint', function done(){ document.body.classList.remove('printing'); document.title = old; window.removeEventListener('afterprint', done); });
}
function buildPrint(qs, mode) {
  window.__dpPrint = true;
  const html = qs.map((q, i) => sheetPage(q, i === 0) + (mode === 's' ? planPage(q) : blankPages(q))).join('');
  window.__dpPrint = false;
  return html;
}
window.demoPrint = function(id, mode) {
  const q = byId(id); if (!q) return;
  doPrint(buildPrint([q], mode || 'q'), `수업실연 ${label(q)}${mode==='s'?' 실연 구상':''}`);
};
window.demoPrintList = function(mode) {
  const qs = VT === 'yq' ? L().filter(q => q.src==='예상' && pass(q)) : L().filter(q => q.src==='기출' && pass(q)).sort((a,b)=>(b.year-a.year)||(a.kind>b.kind?1:-1));
  if (!qs.length) return;
  doPrint(buildPrint(qs, mode), `수업실연 ${VT==='yq'?'예상':'기출'} ${mode==='s'?'실연 구상':'문제지'} (${qs.length}문제)`);
};

// ── 기존 화면과 연결 ──
const _sel = window.selSubj, _render = window.render, _rc = window.renderContent, _print = window.printSheet;
window.selSubj = function(key, btn) {
  if (key !== KEY) return _sel(key, btn);
  CUR_SUBJ = KEY;
  const vb = document.querySelector('.view-bar'); if (vb) vb.style.display = 'none';
  document.querySelectorAll('.subj-btn').forEach(b=>b.classList.remove('on')); if (btn) btn.classList.add('on');
  document.getElementById('hdr-cnt').textContent = `2차 수업실연 · 기출 ${L().filter(q=>q.src==='기출').length} · 예상 ${L().filter(q=>q.src==='예상').length}`;
  demoRender();
};
window.render = function() { if (CUR_SUBJ === KEY) return demoRender(); return _render(); };
window.renderContent = function() { if (CUR_SUBJ === KEY) { document.getElementById('content-area').innerHTML = contentHtml(); return; } return _rc(); };
window.printSheet = function(mode) { if (CUR_SUBJ === KEY) return; return _print(mode); };
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.getElementById('subj-tabs'); if (!tabs || !L().length) return;
  const ref = [...tabs.children].find(b => (b.getAttribute('onclick')||'').includes("'__ivw'"));
  const html = `<button class="subj-btn" onclick="selSubj('${KEY}',this)">🧑‍🏫 수업실연</button>`;
  if (ref) ref.insertAdjacentHTML('afterend', html); else tabs.insertAdjacentHTML('beforeend', html);
});
const css = document.createElement('style');
css.textContent = `
.has-tbar #content-area{padding-bottom:96px}
.dm-sub{font-size:11.5px;font-weight:400;color:var(--t3);margin-left:4px}
.dm-conds{margin:4px 0 0;padding-left:20px;font-size:13px;line-height:1.75}.dm-conds>li{margin:3px 0}.dm-conds ul{margin:2px 0;padding-left:16px;color:var(--t2)}
.dm-conds .tag{font-size:10px;padding:0 5px}.dm-off{opacity:.55}
.dm-env{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:4px}.dm-env th{width:24%;text-align:left;color:var(--t2);font-weight:600;padding:4px 6px;border-bottom:1px solid var(--b1);vertical-align:top}.dm-env td{padding:4px 6px;border-bottom:1px solid var(--b1);line-height:1.6}
.dm-mat .prob-text{line-height:1.85}.dm-svg{display:block;max-width:320px;width:100%;margin:6px auto 0}
.dm-tbar.jd{background:#6a3d9a}.dm-tbar.demo{background:#1a6b40}.dm-tbar.end{background:#333}.dm-tnote{color:#ffe08a;font-weight:700;margin-left:4px}
.dm-jd{margin-top:10px;padding:8px 10px;border:1px solid #e0d4f0;border-radius:12px;background:#faf7fe}.dm-jd summary{cursor:pointer;font-size:13px;font-weight:700}
.dm-jdi{margin-top:8px}.dm-jdh{font-size:12px;line-height:1.6;margin-bottom:3px}.dm-jdi textarea{width:100%;box-sizing:border-box;font-size:13px;line-height:1.6}
.dm-tl{display:flex;gap:2px;margin:2px 0 8px}.dm-tl i{font-style:normal;background:#e6f1ea;color:#1a6b40;border-radius:5px;padding:4px 3px;font-size:10.5px;text-align:center;line-height:1.3;min-width:0;overflow:hidden}.dm-tl i b{display:block;font-size:11px}
.dp-curs{background:#f6f7fb;border-radius:8px;padding:8px 10px;margin:0 0 12px}.dp-cur{font-size:11px;line-height:1.6;color:var(--t3,#667);margin:2px 0}.dp-cur b{color:#3a4a7a;margin-right:4px}.dp-bd{margin:8px 0 4px}.dp-bdl{font-size:11px;color:#1a6b40;font-weight:700;margin-bottom:3px}.dp-bdb{background:#21402f;border:6px solid #8a6a45;border-radius:6px;padding:10px 12px;color:#f4f1e6;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:flex-start;font-size:12.5px;line-height:1.75}.dp-bdt{flex:1 1 150px;min-width:0}.dp-bdt>div{margin:1px 0}.dp-bdf{flex:0 1 240px;max-width:100%}.dp-fig{max-width:100%;height:auto;display:block}.dp-bdb .katex{color:#f4f1e6}.dp-bt{border-collapse:collapse;margin:4px 0;font-size:12px}.dp-bt td{border:1px solid rgba(244,241,230,.45);padding:2px 7px;text-align:center}.dp-bt tr:first-child td{color:#ffd966}.dp-st{border-left:3px solid #1a6b40;padding:6px 0 6px 10px;margin:0 0 12px}.dp-h{font-size:14px;margin-bottom:4px;display:flex;gap:6px;align-items:center;flex-wrap:wrap}.dp-min{font-size:11px;background:#e6f1ea;color:#1a6b40;border-radius:4px;padding:1px 6px}.dp-cd{font-size:11px;background:#eef0f6;color:#3a4a7a;border-radius:4px;padding:1px 6px}.dp-k{font-size:12.5px;line-height:1.7;color:var(--t2)}.dp-k b{color:#1a6b40;margin-right:2px}.dp-q{font-size:13px;line-height:1.75;margin-top:6px}.dp-tag{display:inline-block;font-size:10.5px;background:#fff3d6;color:#8a5a00;border-radius:4px;padding:0 5px;margin-right:5px}.dp-a{font-size:12.5px;line-height:1.7;margin:2px 0 0 18px;color:var(--t2)}.dp-wrong{color:#a33}.dp-r{color:#1a4a9f;margin-left:4px}
.dm-ul{margin:0;padding-left:18px;line-height:1.8;font-size:13px}
.dm-att{margin-top:8px;padding-top:6px;border-top:1px dashed var(--b1)}.dm-ar{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;padding:3px 0}.dm-ar .ivm{padding:3px 7px;font-size:11px}
.dm-run{display:grid;grid-template-columns:1fr 1fr;gap:6px}.dm-run .pri{grid-column:1/-1}
.dm-pick{display:flex;justify-content:space-between;gap:8px;padding:8px 2px;border-top:1px solid var(--b1);font-size:13px;cursor:pointer}
.dm-stat{display:flex;gap:6px;margin:6px 0}.dm-stat div{flex:1;text-align:center;background:var(--s3);border-radius:9px;padding:6px 2px}.dm-stat b{display:block;font-size:18px}.dm-stat span{font-size:11px;color:var(--t2)}
.dm-tr td{font-size:12px;vertical-align:top}.dm-pat{padding:7px 0;border-top:1px dashed var(--b1);font-size:12.5px;line-height:1.7}.dm-pat summary{cursor:pointer}
.dm-fr{padding:6px 0;border-top:1px dashed var(--b1);font-size:12.5px;line-height:1.7}.dm-fr ul{margin:2px 0;padding-left:18px}
.dm-num{width:56px}
.dm-gd{margin-top:8px;padding:7px 10px;border-radius:9px;background:#eef5ff;border:1px solid #cfe0f7;font-size:12px;line-height:1.7}.dm-gd summary{cursor:pointer;font-weight:700;color:#1a4a9f}.dm-gd ul{margin:4px 0 0;padding-left:18px}
.dm-un{margin:8px 14px}.dm-un summary{cursor:pointer;font-size:13.5px}.dm-lk{font-size:11px;color:#1a4a9f;background:#eef3fb;border-radius:6px;padding:1px 6px;margin-left:4px}
.dm-unb{font-size:12.5px;line-height:1.75;margin-top:6px}.dm-unb ul{margin:2px 0 4px;padding-left:18px}.dm-mis{color:#b3261e;margin-top:2px}
.dm-pt{text-align:center;font-size:12pt;margin-bottom:4mm;line-height:1.6}.dm-pt b{font-size:15pt}
.dm-jdt{width:100%;border-collapse:collapse;font-size:10pt}.dm-jdt th,.dm-jdt td{border:1px solid #555;padding:2mm;vertical-align:top}
`;
document.head.appendChild(css);
})();

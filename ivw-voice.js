// 🎙 2차 면접 — 녹음 + 받아쓰기(브라우저 음성 인식, 무료) + Gemini 키가 있을 때만 켜지는 AI 채점
(function(){
const LS_KEY = 'mt_geminiKey';          // 출제도구와 같은 키(같은 사이트라 한 번만 넣으면 둘 다 씀)
const LS_OPT = 'ivw_voice_opt';
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
const getKey = () => { try { return (localStorage.getItem(LS_KEY) || '').trim(); } catch(e){ return ''; } };
const OPT = () => Object.assign({auto:true, audio:true, model:'gemini-2.5-flash'}, lsGet(LS_OPT, {}));
const byId = id => (window.IVW || []).find(q => q.id === id) || (window.demoVQ ? window.demoVQ(id) : null);
const trK = id => 'ivw_tr_' + id, aiK = id => 'ivw_ai_' + id;

let REC = null;          // {id, mr, stream, chunks, sr, final, interim, t0, srOff, note}
const AUD = {};          // id -> {url, sec}
let AIBUSY = null;

// ── 녹음·받아쓰기 ──
function draw(id) { const el = document.getElementById('ivv-' + id); const q = byId(id); if (el && q) el.outerHTML = window.ivwVoiceBox(q); }
function saveTr(id, t) { lsSet(trK(id), t); }
function startSR() {
  if (!SR || !REC) return;
  const r = new SR(); r.lang = 'ko-KR'; r.continuous = true; r.interimResults = true;
  r.onresult = e => {
    if (!REC) return; let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript;
      if (e.results[i].isFinal) REC.final = (REC.final + ' ' + t).replace(/\s+/g,' ').trim(); else interim += t;
    }
    REC.interim = interim; saveTr(REC.id, REC.final);
    const ta = document.getElementById('ivt-' + REC.id); if (ta && document.activeElement !== ta) ta.value = REC.final;
    const it = document.getElementById('ivi-' + REC.id); if (it) it.textContent = interim;
  };
  r.onerror = e => {
    if (!REC) return;
    if (e.error === 'audio-capture' && REC.mr) {           // 일부 휴대폰: 녹음과 받아쓰기를 동시에 못 함 → 받아쓰기 우선
      try { REC.mr.stop(); } catch(x){} try { REC.stream.getTracks().forEach(t => t.stop()); } catch(x){}
      REC.mr = null; REC.note = '이 기기는 녹음과 받아쓰기를 동시에 못 해서 받아쓰기만 켰어요 (⚙ 설정에서 녹음 파일 끄기 가능)'; draw(REC.id);
    } else if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { REC.srOff = true; REC.note = '마이크(음성 인식) 권한이 막혀 받아쓰기를 못 해요. 브라우저 설정에서 허용해 주세요.'; draw(REC.id); }
  };
  r.onend = () => { if (REC && REC.sr === r && !REC.srOff) { try { r.start(); } catch(x){ setTimeout(() => { if (REC && REC.sr === r) try { r.start(); } catch(y){} }, 300); } } };
  REC.sr = r; try { r.start(); } catch(x){}
}
window.ivwRecStart = async function(id) {
  if (REC) await window.ivwRecStop();
  const prev = lsGet(trK(id), '');
  REC = {id, mr:null, stream:null, chunks:[], sr:null, final: prev, interim:'', t0: Date.now(), note:''};
  const o = OPT();
  if (canRec && o.audio) {
    try {
      const st = await navigator.mediaDevices.getUserMedia({audio:true});
      if (!REC || REC.id !== id) { st.getTracks().forEach(t => t.stop()); return; }
      const mr = new MediaRecorder(st); REC.stream = st; REC.mr = mr;
      mr.ondataavailable = e => { if (e.data && e.data.size) REC && REC.chunks.push(e.data); };
      mr.start(1000);
    } catch(e) { REC.note = '녹음 권한이 없어 받아쓰기만 해요.'; }
  }
  if (SR) startSR(); else if (!REC.mr) REC.note = '이 브라우저는 받아쓰기와 녹음을 지원하지 않아요. 아래 칸에 직접 적어도 AI 채점은 돼요.';
  else REC.note = '이 브라우저는 받아쓰기를 지원하지 않아요(크롬 권장). 녹음만 해요.';
  draw(id); tick();
};
window.ivwRecStop = function() {
  return new Promise(res => {
    if (!REC) return res();
    const R = REC; REC = null;
    try { R.sr && (R.sr.onend = null, R.sr.stop()); } catch(e){}
    if (R.final !== undefined) saveTr(R.id, (R.final + (R.interim ? ' ' + R.interim : '')).trim());
    const done = () => { try { R.stream && R.stream.getTracks().forEach(t => t.stop()); } catch(e){} draw(R.id); res(); };
    if (R.mr && R.mr.state !== 'inactive') {
      R.mr.onstop = () => {
        if (R.chunks.length) { if (AUD[R.id]) URL.revokeObjectURL(AUD[R.id].url); AUD[R.id] = {url: URL.createObjectURL(new Blob(R.chunks, {type: R.mr.mimeType || 'audio/webm'})), sec: Math.round((Date.now()-R.t0)/1000), type: R.mr.mimeType || 'audio/webm'}; }
        done();
      };
      try { R.mr.stop(); } catch(e){ done(); }
    } else done();
  });
};
function tick() { if (!REC) return; const el = document.getElementById('ivc-' + REC.id); if (el) { const s = Math.round((Date.now()-REC.t0)/1000); el.textContent = String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0'); } setTimeout(tick, 500); }
window.ivwTrEdit = function(id, v) { saveTr(id, v); if (REC && REC.id === id) REC.final = v; };
window.ivwTrClear = function(id) { if (!confirm('받아 적은 답변을 지울까요?')) return; saveTr(id, ''); localStorage.removeItem(aiK(id)); if (REC && REC.id === id) REC.final = ''; draw(id); const q = byId(id); if (q && q.demo) { if (window.demoSetMarks) window.demoSetMarks(id, {}); } else { const g = document.getElementById('ivg-' + id); if (g && q) window.ivwSetMarks(id, {}); } };
// 타이머와 연결: 한 문항 연습에서 답변 시간이 시작되면 자동 녹음, 끝나면 멈춤
window.ivwVoicePhase = function(mode, ref, phase) {
  if (phase === 'ans' && mode === 'one' && OPT().auto) setTimeout(() => window.ivwRecStart(ref), 150);
  if (phase === 'end' && REC) window.ivwRecStop();
};

// ── AI 채점 ──
function prompt(q, ans) {
  if (q.demo) {
    const jd = (lsGet('ivw_jdtxt_'+q.id, '') || '');
    return `[수업실연 문제 — 자료 요약]\n${q.text}\n[채점할 조건]\n${q.items.map((it,i)=>it.skip?'':`${i+1}. ${it.n}: ${it.ck}`).filter(Boolean).join('\n')}\n${jd?`[수험생이 쓴 지도안]\n${jd}\n`:''}[수험생 실연 — 음성 인식 결과라 띄어쓰기·오탈자가 있을 수 있음. 판서는 들리지 않으므로 말로 드러난 것만 판단]\n${ans}`;
  }
  const items = q.items.map((it, i) => `${i+1}. ${it.n} — 채점 포인트: ${it.ck} / 참고 예시: ${it.ex}`).join('\n');
  return `[문항 유형] ${q.kind === '즉답' ? '즉답형' : '구상형'}
[제시문]
${q.text}
[질문]
${q.subs ? q.subs.map((s,i)=>`1-${i+1}. ${s}`).join('\n') : q.ask}
[요구 항목]
${items}
[수험생 답변 — 음성 인식 결과라 띄어쓰기·오탈자가 있을 수 있음]
${ans}`;
}
const SYS = `너는 한국 중등교사 임용 2차 교직적성 심층면접의 채점 보조다. 수험생 답변이 각 요구 항목을 충족했는지 판정한다.
판정 기준:
- ok(적절): 그 항목이 요구한 것을 말했고, 제시문 상황과 연결된 근거나 구체적 방법이 있다.
- weak(근거 부족): 말하긴 했지만 추상적이거나 제시문과 연결이 약하거나 구체성이 부족하다.
- miss(누락): 말하지 않았거나 요구와 다른 것을 말했다.
원칙: 참고 예시와 표현이 달라도 요구를 충족하면 ok. 말의 양이 많다고 점수를 주지 않는다. 음성 인식 오류로 보이는 단어는 너그럽게 해석한다. 답변에 없는 내용을 지어내지 않는다.
반드시 아래 JSON만 출력한다(한국어):
{"items":[{"i":1,"mark":"ok|weak|miss","why":"판정 이유 한 문장(답변 속 표현을 짧게 인용)"}],"good":"잘한 점 한두 문장","fix":"가장 먼저 고칠 점 한두 문장","better":"가장 약한 항목을 고쳐 말하는 예시 문장 1~2개"}`;
const SYS_DEMO = `너는 한국 중등 수학 임용 2차 수업실연의 채점 보조다. 수험생의 실연(음성 인식 결과)이 각 실연 조건을 충족했는지 판정한다.
판정 기준:
- ok(충족): 조건이 요구한 장면(활동·발문·학생 참여·정당화·오류 수정 등)을 실연에서 분명히 보여 주었다.
- weak(부족): 다루긴 했지만 학생 활동이나 발문, 상호작용, 수학적 근거가 약하거나 교사 혼자 설명하고 끝냈다.
- miss(누락): 하지 않았거나 조건과 다른 것을 했다.
원칙: 수학적으로 틀린 설명이 있으면 그 조건은 ok가 될 수 없다. 길게 말했다고 점수를 주지 않는다. 판서는 들리지 않으니 "판서한다"는 말이나 설명으로만 판단하고, 판서 관련 조건은 너그럽게 본다. 음성 인식 오류는 너그럽게 해석한다. 답변에 없는 내용을 지어내지 않는다. 조건 번호는 문제의 번호를 그대로 쓴다.
반드시 아래 JSON만 출력한다(한국어):
{"items":[{"i":1,"mark":"ok|weak|miss","why":"판정 이유 한 문장(실연 속 표현을 짧게 인용)"}],"good":"잘한 점 한두 문장","fix":"가장 먼저 고칠 점 한두 문장","better":"가장 약한 조건을 살리는 발문이나 활동 예시 1~2개"}`;
window.ivwAiGrade = async function(id) {
  const q = byId(id), key = getKey(); if (!q) return;
  if (!key) { alert('⚙ 설정에서 Gemini API 키를 먼저 넣어 주세요'); return; }
  if (REC && REC.id === id) await window.ivwRecStop();
  const ans = (lsGet(trK(id), '') || '').trim();
  if (ans.length < (q.demo ? 60 : 15)) { alert('답변이 너무 짧아요. 녹음하거나 칸에 직접 적어 주세요.'); return; }
  AIBUSY = id; draw(id);
  const o = OPT();
  if (q.demo) { const t = q.items.map((it,i) => it.skip ? '' : (lsGet('dm_jd_'+id+'_'+i, '') ? `(조건 ${i+1}) ${lsGet('dm_jd_'+id+'_'+i, '')}` : '')).filter(Boolean).join('\n'); lsSet('ivw_jdtxt_'+id, t); }
  const body = { system_instruction:{parts:[{text: q.demo ? SYS_DEMO : SYS}]}, contents:[{role:'user', parts:[{text:prompt(q, ans)}]}],
    generationConfig:{ temperature:0.2, maxOutputTokens:2048, responseMimeType:'application/json', thinkingConfig:{thinkingBudget:0} } };
  let res;
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + o.model + ':generateContent?key=' + encodeURIComponent(key), {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)});
    const d = await r.json();
    if (d.error) throw new Error(d.error.message);
    const txt = ((d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || []).map(p => p.text || '').join('');
    res = JSON.parse(txt.replace(/^```json\s*|```\s*$/g, ''));
    if (!res || !Array.isArray(res.items)) throw new Error('응답 형식이 달라요');
  } catch(e) { AIBUSY = null; lsSet(aiK(id), {err: String(e.message || e), t: Date.now()}); draw(id); return; }
  AIBUSY = null;
  const m = {};
  res.items.forEach(x => { const i = (+x.i) - 1; if (i >= 0 && i < q.items.length && !q.items[i].skip && ['ok','weak','miss'].includes(x.mark)) m[i] = x.mark; });
  lsSet(aiK(id), {items: res.items, good: res.good||'', fix: res.fix||'', better: res.better||'', t: Date.now(), model: o.model});
  if (q.demo) window.demoSetMarks(id, m); else window.ivwSetMarks(id, m);
  draw(id);
};
window.ivwAiWhy = function(id, i) {
  const a = lsGet(aiK(id), null); if (!a || !a.items) return '';
  const x = a.items.find(y => (+y.i) - 1 === i); return x && x.why ? `<div class="iv-why">🤖 ${esc(x.why)}</div>` : '';
};

// ── 카드 안 상자 ──
window.ivwVoiceBox = function(q) {
  const id = q.id, on = REC && REC.id === id, tr = lsGet(trK(id), ''), a = lsGet(aiK(id), null), key = getKey(), au = AUD[id];
  const recBtn = on
    ? `<button class="pbtn iv-recon" onclick="event.stopPropagation();ivwRecStop()">■ 멈춤 <span id="ivc-${id}">00:00</span></button>`
    : `<button class="pbtn" onclick="event.stopPropagation();ivwRecStart('${id}')">🎙 ${tr ? '이어서 녹음' : '녹음·받아쓰기'}</button>`;
  const aiBtn = key
    ? `<button class="pbtn pri" ${AIBUSY===id?'disabled':''} onclick="event.stopPropagation();ivwAiGrade('${id}')">${AIBUSY===id?'🤖 채점 중…':'🤖 AI 채점'}</button>`
    : '';
  let ai = '';
  if (a && a.err) ai = `<div class="iv-aierr">AI 채점을 못 했어요: ${esc(a.err)}<br>키가 맞는지, 무료 사용량을 넘지 않았는지 확인해 주세요.</div>`;
  else if (a && a.items) ai = `<div class="iv-ai"><div class="iv-ai-h">🤖 AI 채점 결과 <span>아래 ${byId(id)&&byId(id).demo?'조건별':'요소별'} 채점에 반영했어요 · 직접 고칠 수 있어요</span></div>
    ${a.good?`<div><b>잘한 점</b> ${esc(a.good)}</div>`:''}${a.fix?`<div><b>고칠 점</b> ${esc(a.fix)}</div>`:''}${a.better?`<div class="iv-better"><b>이렇게 말해 보기</b> ${esc(a.better)}</div>`:''}
    <div class="iv-ai-n">AI 판정은 참고용이에요. 음성 인식이 틀린 부분이 있으면 칸을 고친 뒤 다시 채점하세요.</div></div>`;
  return `<div class="ivv" id="ivv-${id}" onclick="event.stopPropagation()">
    <div class="ivv-h">🎙 내 답변</div>
    <div class="ivv-b">${recBtn}${aiBtn}${tr?`<button class="pbtn sm0" onclick="ivwTrClear('${id}')">지우기</button>`:''}</div>
    ${on ? `<div class="iv-live">● 말하는 중… <span id="ivi-${id}"></span></div>` : ''}
    ${REC && on && REC.note ? `<div class="iv-vnote">${esc(REC.note)}</div>` : ''}
    <textarea class="pin ivt" id="ivt-${id}" rows="${tr?5:3}" placeholder="녹음하면 여기에 받아 적혀요. 직접 적거나 고쳐도 돼요." oninput="ivwTrEdit('${id}',this.value)">${esc(tr)}</textarea>
    ${au ? `<div class="iv-aud"><audio controls src="${au.url}"></audio><a href="${au.url}" download="면접답변_${id}.${/mp4/.test(au.type)?'m4a':'webm'}">저장</a><span>${Math.floor(au.sec/60)}분 ${au.sec%60}초 · 새로고침하면 사라져요</span></div>` : ''}
    ${key ? '' : `<div class="iv-vnote">⚙ 설정에서 Gemini API 키를 넣으면 🤖 AI 채점이 켜져요. 키가 없어도 녹음·받아쓰기는 돼요.</div>`}
    ${ai}
  </div>`;
};

// ── 설정 ──
window.ivwVoiceSave = function() {
  const k = (document.getElementById('ivk-key').value || '').trim();
  try { if (k) localStorage.setItem(LS_KEY, k); else localStorage.removeItem(LS_KEY); } catch(e){}
  lsSet(LS_OPT, {auto: document.getElementById('ivk-auto').checked, audio: document.getElementById('ivk-audio').checked, model: document.getElementById('ivk-model').value});
  const n = document.getElementById('ivk-msg'); if (n) n.textContent = '저장했어요 ✓';
};
window.ivwVoiceSettings = function() {
  const o = OPT(), k = getKey();
  return `<div class="pcard"><div class="pc-h">🎙 녹음·받아쓰기·AI 채점</div>
    <div class="ivs-r"><label><input type="checkbox" id="ivk-auto" ${o.auto?'checked':''}> 한 문항 연습에서 답변 시간이 되면 자동으로 녹음 시작</label></div>
    <div class="ivs-r"><label><input type="checkbox" id="ivk-audio" ${o.audio?'checked':''}> 받아쓰기와 함께 녹음 파일도 만들기 (다시 듣기용)</label></div>
    <div class="ivs-r"><b>Gemini API 키</b> (AI 채점용, 이 기기에만 저장 · 출제도구와 같은 키)<input type="password" class="pin" id="ivk-key" value="${esc(k)}" placeholder="AIza…" autocomplete="off" style="width:100%;box-sizing:border-box;margin-top:4px"></div>
    <div class="ivs-r"><b>모델</b> <select class="pin" id="ivk-model"><option value="gemini-2.5-flash" ${o.model==='gemini-2.5-flash'?'selected':''}>gemini-2.5-flash (기본)</option><option value="gemini-2.5-flash-lite" ${o.model==='gemini-2.5-flash-lite'?'selected':''}>gemini-2.5-flash-lite (더 빠름·가벼움)</option></select></div>
    <button class="pbtn pri wide" onclick="ivwVoiceSave()">저장</button> <span id="ivk-msg" class="pc-note"></span>
    <div class="pc-note">받아쓰기는 브라우저 음성 인식을 써서 무료예요(크롬·사파리 권장). 녹음 파일은 이 기기 메모리에만 있고 새로고침하면 사라져요. AI 채점을 누르면 문항과 받아 적은 답변이 Google Gemini로 보내져요. 무료 등급은 하루 사용량 제한이 있고, 보낸 내용이 Google 서비스 개선에 쓰일 수 있어요.</div></div>`;
};

const css = document.createElement('style');
css.textContent = `
.ivv{margin-top:10px;padding:10px 12px;border:1px solid #d6e0f0;border-radius:12px;background:#f7faff}
.ivv-h{font-size:13px;font-weight:700;margin-bottom:6px}.ivv-b{display:flex;gap:6px;flex-wrap:wrap}
.iv-recon{background:#c0392b;color:#fff;border-color:#c0392b}.iv-recon span{font-family:'DM Mono',monospace;margin-left:4px}
.iv-live{margin-top:6px;font-size:12px;color:#c0392b}.iv-live span{color:var(--t2)}
.ivt{width:100%;box-sizing:border-box;margin-top:7px;line-height:1.65;font-size:13px}
.iv-aud{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px;font-size:11px;color:var(--t3)}.iv-aud audio{height:34px;max-width:100%}
.iv-vnote{margin-top:6px;font-size:11.5px;color:var(--t3);line-height:1.6}
.iv-ai{margin-top:8px;padding:8px 10px;border-radius:9px;background:#fff;border:1px solid #d6e0f0;font-size:12.5px;line-height:1.7}
.iv-ai-h{font-weight:700;margin-bottom:3px}.iv-ai-h span{font-weight:400;font-size:11px;color:var(--t3);margin-left:4px}
.iv-better{background:#f1f5fb;border-radius:7px;padding:5px 8px;margin-top:4px}.iv-ai-n{font-size:10.5px;color:var(--t3);margin-top:4px}
.iv-aierr{margin-top:8px;padding:8px 10px;border-radius:9px;background:#fde8ec;color:#b3261e;font-size:12px;line-height:1.6}
.iv-why{font-size:11px;color:#1a4a9f;margin-top:2px;line-height:1.5}
.ivs-r{margin:8px 0;font-size:12.5px;line-height:1.6}
`;
document.head.appendChild(css);
})();

// @ts-nocheck
// 첫 화면 「AI 강의 설계실」 — 강의안 고르기 + 3D 아기 AI 장면 (원본 시안: ego/kailea-redesign-20261220)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';


export function startPlanner(root: HTMLElement, use3D: boolean): () => void {
  /* ───────── 1. 강의안 만들기 (예시 구성 규칙) ───────── */
  const ORG = {
    '공공기관': { doc: '공문·보고서', who: '공공기관 직원' },
    '기업': { doc: '기획서·회의록', who: '임직원' },
    '병원·의료': { doc: '환자 안내문·직원 교육자료', who: '의료기관 직원' },
    '복지·노인일자리': { doc: '사업 보고서·참여자 안내문', who: '기관 종사자' },
    '청년·대학': { doc: '자기소개서·포트폴리오', who: '청년' },
    '소상공인': { doc: '홍보 문구·SNS 글', who: '사장님' },
  };
  const TOPIC = {
    '문서·보고서': { core: ['생성형 AI로 {doc} 초안 쓰기', '엑셀·표 자료를 AI로 정리하고 요약하기', '우리 기관 말투로 다듬는 프롬프트 만들기'], prac: '{doc} 한 편을 AI와 끝까지 완성', tutor: '정민경' },
    '업무 자동화': { core: ['반복 업무 찾기: 무엇을 AI에게 맡길까', 'AI 업무비서 만들기: 자료 모으기·정리 자동화', '{doc} 작성 흐름을 한 번에 돌리는 자동화'], prac: '내 반복 업무 하나를 자동화로 바꾸기', tutor: '정경' },
    '홍보물·영상': { core: ['AI로 홍보 문구와 카드뉴스 만들기', '캔바 × AI로 {doc} 디자인하기', 'AI로 30초 홍보 영상 만들기'], prac: '우리 기관 홍보물 한 세트 완성', tutor: '박연제' },
    '바이브 코딩': { core: ['바이브 코딩이란: 말로 만드는 프로그램', '우리 업무용 작은 웹 도구 직접 만들기', '만든 도구를 고치고 동료와 나누기'], prac: '내 업무용 도구 하나 완성해 발표', tutor: '정경' },
    'AI 첫걸음': { core: ['내 수준 확인하고 AI 첫 대화 해 보기', '질문 잘하는 법: 업무에 바로 쓰는 프롬프트', '{doc}에 AI 써 보기와 안전하게 쓰는 기준'], prac: '오늘 배운 것으로 {doc} 하나 써 보기', tutor: '정민경' },
  };
  // 「잘 모르겠어요」를 고르면 대상에 맞춰 협회가 추천
  const REC = { '공공기관': '문서·보고서', '기업': '업무 자동화', '병원·의료': '문서·보고서', '복지·노인일자리': 'AI 첫걸음', '청년·대학': '바이브 코딩', '소상공인': '홍보물·영상' };
  const UNSURE = '잘 모르겠어요';
  function resolve(s) {
    const r = { ...s, recTime: s.time === UNSURE, recTopic: s.topic === UNSURE };
    if (r.recTime) r.time = s.org === '복지·노인일자리' ? '2회 과정' : '2시간 특강';
    if (r.recTopic) r.topic = REC[s.org];
    return r;
  }
  function plan(sel0) {
    const sel = resolve(sel0);
    const o = ORG[sel.org], tp = TOPIC[sel.topic];
    const f = s => s.replace('{doc}', o.doc);
    const intro = `AI 지금 어디까지 왔나 — ${sel.org} 현장 사례`;
    const close = '나만의 프롬프트 정리와 질의응답';
    let rows;
    if (sel.time === '2시간 특강') rows = [['20분', intro], ['30분', f(tp.core[0])], ['40분', f(tp.core[1]), '실습'], ['30분', close]];
    else if (sel.time === '4시간 실습') rows = [['30분', intro], ['50분', f(tp.core[0]), '실습'], ['50분', f(tp.core[1]), '실습'], ['60분', f(tp.core[2]), '실습'], ['50분', f(tp.prac), '실습·발표']];
    else rows = [['1회차', intro], ['1회차', f(tp.core[0]), '실습'], ['1회차', f(tp.core[1]), '실습'], ['2회차', f(tp.core[2]), '실습'], ['2회차', f(tp.prac), '실습·발표']];
    return {
      title: `${sel.org} 맞춤 「${sel.topic}」 AI 교육 · ${sel.time}`,
      rows, tutor: tp.tutor, sel, rec: sel.recTime || sel.recTopic,
    };
  }

  /* ───────── 2. 화면(HTML) 연결 ───────── */
  const sel = { org: '공공기관', time: '2시간 특강', topic: '문서·보고서' };
  root.querySelectorAll('.opts').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    g.querySelectorAll('.opt').forEach(x => x.classList.toggle('on', x === b)); sel[g.dataset.k] = b.textContent;
  }));
  const $ = id => root.querySelector('#aph-' + id);
  const logEl = $('log');
  let logTimers = [];
  function logLines(lines) {
    logTimers.forEach(clearTimeout); logTimers = [];
    logEl.innerHTML = '<b>AI 설계 기록</b>';
    lines.forEach(([t, txt]) => logTimers.push(setTimeout(() => {
      const p = document.createElement('p'); p.textContent = '› ' + txt; logEl.appendChild(p);
      while (logEl.querySelectorAll('p').length > 4) logEl.querySelector('p').remove();
    }, t * 1000)));
  }
  function showResult(pl) {
    const s = pl.sel;
    $('rTag').textContent = pl.rec ? `협회 추천 구성 · ${s.org}에서 많이 찾는 구성으로 골랐어요` : `예시 구성안 · ${s.org} · ${s.time} · ${s.topic}`;
    $('rTitle').textContent = pl.title;
    $('rList').innerHTML = pl.rows.map(r => `<li><b>${r[0]}</b><span>${r[1]}${r[2] ? ` <small>${r[2]}</small>` : ''}</span></li>`).join('');
    $('rMeta').textContent = `실습은 무료 기능으로 전원이 직접 해 봐요 · 추천 강사 예: ${pl.tutor} · 상담 후 기관 업무에 맞게 확정합니다.`;
    const planText = `[홈페이지 AI 강의안] ${pl.title}\n` + pl.rows.map(r => `- ${r[0]} ${r[1]}${r[2] ? ' (' + r[2] + ')' : ''}`).join('\n');
    $('rCta').href = '/dispatch/?' + new URLSearchParams({ plan: planText, topic: `${s.topic} · ${s.time}`, org: s.org }).toString() + '#inquiry';
    $('picker').style.display = 'none'; $('result').classList.add('show');
  }
  $('again').onclick = () => { $('result').classList.remove('show'); $('picker').style.display = ''; };
  $('go').onclick = () => { $('go').disabled = true; build(sel, true); };
  if (!use3D) {
    $('go').onclick = () => { showResult(plan(sel)); };
    return () => { logTimers.forEach(clearTimeout); };
  }

  /* ───────── 3. 3D 장면 ───────── */
  const host = $('scene'), labelsHost = $('labels');
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x061120);
  scene.fog = new THREE.Fog(0x061120, 12, 26);
  const cam = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const world = new THREE.Group(); scene.add(world);

  scene.add(new THREE.HemisphereLight(0x9fc4ff, 0x061120, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 8, 6); scene.add(key);
  const tealL = new THREE.PointLight(0x6fe0d2, 30, 12); tealL.position.set(-3, 3, 2); scene.add(tealL);
  const blueL = new THREE.PointLight(0x4f7bff, 30, 12); blueL.position.set(4, 2.5, -1); scene.add(blueL);

  // 뒤쪽 은은한 빛
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const back = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x1d4f8f, transparent: true, opacity: 0.55, depthWrite: false }));
  back.scale.set(16, 10, 1); back.position.set(0, 2, -6); world.add(back);

  // 바닥: 빛나는 격자 (가장자리로 갈수록 사라짐)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { t: { value: 0 }, pulse: { value: 0 } },
    vertexShader: 'varying vec2 vU; void main(){ vU = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vU; uniform float t; uniform float pulse;
      void main(){ vec2 g = abs(fract(vU*1.0)-.5); float line = 1.-smoothstep(0.,.03,min(g.x,g.y));
        float d = length(vU); float fade = 1.-smoothstep(2.5,10.,d);
        float wave = smoothstep(.35,0.,abs(d - mod(t*2.2,12.)))*pulse;
        vec3 col = mix(vec3(.15,.45,.6), vec3(.45,.95,.88), wave);
        gl_FragColor = vec4(col, (line*.32 + wave*.25*line + wave*.05)*fade); }`,
  }));
  floor.rotation.x = -Math.PI / 2; world.add(floor);

  // 가운데 설계대 (네모난 받침)
  const deck = new THREE.Mesh(new RoundedBoxGeometry(3.6, 0.14, 2.2, 3, 0.06), new THREE.MeshPhysicalMaterial({ color: 0x0f2340, metalness: 0.6, roughness: 0.3, clearcoat: 1 }));
  deck.position.y = 0.07; world.add(deck);
  const deckEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.62, 0.15, 2.22)), new THREE.LineBasicMaterial({ color: 0x6fe0d2, transparent: true, opacity: 0.7 }));
  deckEdge.position.y = 0.07; world.add(deckEdge);
  const deckGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x3eb0a6, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
  deckGlow.scale.set(6, 2.2, 1); deckGlow.position.set(0, 0.3, 0); world.add(deckGlow);

  // 글자 판 만들기
  function labelTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
  function wrapText(x, text, maxW) { const out = []; let line = ''; for (const ch of text) { if (x.measureText(line + ch).width > maxW && line) { out.push(line); line = ch; } else line += ch; } if (line) out.push(line); return out; }

  // 떠다니는 자료 조각
  const SHARDS = ['공문', '회의록', '엑셀 표', '안내문', '카드뉴스', '홍보 영상'];
  const shards = SHARDS.map((w, i) => {
    const tex = labelTex(256, 160, (x, W, H) => {
      x.fillStyle = 'rgba(14,38,66,.92)'; x.beginPath(); x.roundRect(4, 4, W - 8, H - 8, 22); x.fill();
      x.strokeStyle = 'rgba(111,224,210,.8)'; x.lineWidth = 4; x.stroke();
      x.fillStyle = '#6fe0d2'; x.fillRect(26, 34, 46, 8); x.fillStyle = 'rgba(160,190,225,.5)'; x.fillRect(26, 112, 150, 7); x.fillRect(26, 126, 110, 7);
      x.fillStyle = '#fff'; x.font = '800 40px Pretendard, sans-serif'; x.fillText(w, 26, 92);
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.49), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false, fog: false }));
    const a = (i / SHARDS.length) * Math.PI * 2;
    const home = new THREE.Vector3(-1.4 + i * 1.0, 4.7 + (i % 2) * 0.55, -2.8);
    m.position.copy(home); world.add(m);
    return { m, home, seed: i * 1.7, fly: null };
  });

  // AI 세 명 — 동글동글 아기 로봇
  const AG = [
    { name: '리서치 AI', color: 0x5f8bff, css: '#5f8bff', idle: '대기 중', busy: '기관 업무·자료 분석 중…', pos: new THREE.Vector3(-2.2, 2.2, -0.9) },
    { name: '설계 AI', color: 0x2fb5a8, css: '#2fb5a8', idle: '대기 중', busy: '강의 순서 짜는 중…', pos: new THREE.Vector3(2.7, 2.6, -1.0) },
    { name: '실습 AI', color: 0xff8a6a, css: '#ff8a6a', idle: '대기 중', busy: '실습 과제 만드는 중…', pos: new THREE.Vector3(2.5, 0.75, 1.5) },
  ];
  const whiteM = new THREE.MeshStandardMaterial({ color: 0xd9e1ec, roughness: 0.5, metalness: 0.0 });
  const screenM = new THREE.MeshStandardMaterial({ color: 0x14223a, roughness: 0.2 });
  const agents = AG.map((a, i) => {
    const g = new THREE.Group(); g.position.copy(a.pos); world.add(g);
    const r = new THREE.Group(); r.position.y = -0.72; g.add(r);
    const col = new THREE.MeshStandardMaterial({ color: a.color, roughness: 0.42 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.2, 8, 20), col); body.position.y = 0.42; body.scale.set(1, 1, 0.9); r.add(body);
    const belly = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), whiteM); belly.position.set(0, 0.42, 0.22); r.add(belly);
    const head = new THREE.Group(); head.position.y = 0.98; r.add(head);
    head.add(new THREE.Mesh(new RoundedBoxGeometry(0.74, 0.6, 0.58, 4, 0.22), whiteM));
    const face = new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.42, 0.05, 4, 0.13), screenM); face.position.z = 0.28; head.add(face);
    const eyeM = new THREE.MeshBasicMaterial({ color: 0x9ff8ff });
    const eyes = [-0.12, 0.12].map(x => { const e = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.065, 4, 10), eyeM); e.position.set(x, 0.03, 0.31); head.add(e); return e; });
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.013, 6, 16, Math.PI), eyeM); smile.position.set(0, -0.08, 0.31); smile.rotation.z = Math.PI; head.add(smile);
    [-0.22, 0.22].forEach(x => { const ck = new THREE.Mesh(new THREE.CircleGeometry(0.038, 16), new THREE.MeshBasicMaterial({ color: 0xff9bb8, transparent: true, opacity: 0.85 })); ck.position.set(x, -0.06, 0.307); head.add(ck); });
    [-0.39, 0.39].forEach(x => { const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.07, 16), col); ear.rotation.z = Math.PI / 2; ear.position.x = x; head.add(ear); });
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.2), whiteM); ant.position.y = 0.39; head.add(ant);
    const bulbM = new THREE.MeshBasicMaterial({ color: a.color });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), bulbM); bulb.position.y = 0.51; head.add(bulb);
    const arms = [-1, 1].map(sd => { const pv = new THREE.Group(); pv.position.set(sd * 0.29, 0.56, 0); r.add(pv); const am = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.16, 4, 10), whiteM); am.position.y = -0.12; pv.add(am); return pv; });
    [-1, 1].forEach(sd => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), col); f.position.set(sd * 0.12, 0.1, 0.03); f.scale.set(1, 0.7, 1.3); r.add(f); });
    const jet = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: a.color, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })); jet.scale.set(0.7, 0.35, 1); jet.position.y = -0.72; g.add(jet);
    // 몸 주변 은은한 빛 (어두운 곳에서도 또렷하게)
    g.scale.setScalar(0.92);
    const el = document.createElement('div'); el.className = 'lbl'; el.style.setProperty('--c', a.css); el.innerHTML = `<b>${a.name}</b><span>${a.idle}</span>`; labelsHost.appendChild(el);
    return { ...a, g, head, eyes, arms, bulbM, jet, el, st: el.querySelector('span'), busyT: 0, seed: i * 2.1, blink: 2 + i, hop: 0 };
  });

  // AI → 설계대로 흐르는 빛 입자
  const boardTop = new THREE.Vector3(0, 1.4, 0);
  const beams = agents.map(a => {
    const mid = a.pos.clone().add(boardTop).multiplyScalar(0.5); mid.y += 1.1;
    const curve = new THREE.QuadraticBezierCurve3(a.pos.clone(), mid, boardTop.clone());
    const n = 46, pos = new Float32Array(n * 3), ts = new Float32Array(n).map((_, i) => i / n);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0x8ff3e6, size: 0.07, map: glowTex, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false });
    world.add(new THREE.Points(geo, mat));
    const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
    const line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0x3eb0a6, transparent: true, opacity: 0.12 })); world.add(line);
    return { curve, geo, pos, ts, mat, line, on: 0 };
  });

  // 강의 구성 판 (쌓이는 블록)
  let slabs = [];
  function makeSlab(row, idx) {
    const W = 3.1, H = 0.36, D = 1.2;
    const g = new THREE.Group();
    const box = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 3, 0.07), new THREE.MeshPhysicalMaterial({ color: 0x10294a, metalness: 0.3, roughness: 0.25, clearcoat: 1, transparent: true, opacity: 1 }));
    g.add(box);
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D)), new THREE.LineBasicMaterial({ color: 0x6fe0d2, transparent: true, opacity: 0.9 })); g.add(edge);
    const tex = labelTex(1024, 118, (x, Wd, Hd) => {
      x.fillStyle = '#6fe0d2'; x.font = '800 40px Pretendard, sans-serif'; x.fillText(row[0], 26, 74);
      x.fillStyle = '#ffffff'; x.font = '700 42px Pretendard, sans-serif';
      const lines = wrapText(x, row[1], 760); x.fillText(lines[0] + (lines.length > 1 ? '…' : ''), 190, 74);
      if (row[2]) { x.fillStyle = 'rgba(111,224,210,.2)'; x.beginPath(); x.roundRect(Wd - 150, 30, 124, 58, 14); x.fill(); x.fillStyle = '#9ff3e8'; x.font = '700 30px Pretendard'; x.fillText('실습', Wd - 118, 70); }
    });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.12, (W - 0.12) * 118 / 1024), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    front.position.z = D / 2 + 0.01; g.add(front);
    const target = new THREE.Vector3(0, 0.42 + idx * 0.46, 0);
    world.add(g);
    return { g, box, edge, front, target, from: null, t0: 0, dur: 0.95 };
  }

  /* ───────── 4. 움직임 순서 ───────── */
  let clockT = 0, jobs = [], building = false, gone = [];
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3);
  function after(sec, fn) { jobs.push({ at: clockT + sec, fn }); }

  function build(s, showCard) {
    building = true;
    const pl = plan(s);
    // 이전 블록 위로 날려 보내기
    slabs.forEach(sl => { sl.leave = clockT; gone.push(sl); }); slabs = [];
    floor.material.uniforms.pulse.value = 1;
    logLines([[0, `${s.org} · ${pl.sel.time} · ${pl.sel.topic} 설계 시작`], [0.6, pl.rec ? `${s.org}에 맞는 주제·시간 추천 중` : `${ORG[s.org].doc} 업무 흐름 분석`], [1.3, '난이도: 처음 쓰는 분 기준으로 맞춤'], [1.9, `강의 ${pl.rows.length}단계 구성 중`], [1.6 + pl.rows.length * 0.45 + 0.8, '✓ 맞춤 강의안 완성']]);
    agents.forEach((a, i) => after(i * 0.25, () => { a.busyT = 1; a.el.classList.add('busy'); a.st.textContent = a.busy; }));
    beams.forEach((b, i) => after(0.5 + i * 0.2, () => b.on = 1));
    // 자료 조각을 AI에게 보내기
    const pick = [...shards].sort(() => Math.random() - 0.5).slice(0, 6);
    pick.forEach((sh, i) => after(0.1 + i * 0.12, () => { sh.fly = { t0: clockT, from: sh.m.position.clone(), to: agents[i % 3].pos.clone(), back: false }; }));
    pl.rows.forEach((row, i) => after(1.5 + i * 0.45, () => {
      const sl = makeSlab(row, i); sl.from = agents[i % 3].pos.clone(); sl.t0 = clockT; sl.g.position.copy(sl.from); sl.g.scale.setScalar(0.05); slabs.push(sl);
    }));
    const end = 1.5 + pl.rows.length * 0.45 + 1.0;
    after(end, () => {
      agents.forEach(a => { a.busyT = 0; a.hop = 1; a.el.classList.remove('busy'); a.st.textContent = '완료! ✨'; });
      beams.forEach(b => b.on = 0); floor.material.uniforms.pulse.value = 0; building = false;
      if (showCard) { showResult(pl); $('go').disabled = false; }
      setTimeout(() => agents.forEach(a => { if (!a.busyT) a.st.textContent = a.idle; }), 2500);
    });
  }

  /* ───────── 5. 화면 크기·마우스 ───────── */
  let mx = 0, my = 0;
  const onMove = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  addEventListener('pointermove', onMove);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.35, 0.9); composer.addPass(bloom);
  composer.addPass(new OutputPass());
  let baseX = 0;
  function size() {
    const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h); composer.setSize(w, h); cam.aspect = w / h;
    const wide = w > 900;
    cam.position.set(0, 3.6, 11.5); cam.lookAt(0, 1.4, 0); cam.updateProjectionMatrix();
    if (!wide) { baseX = 0; world.position.set(0, 1.6, 0); world.scale.setScalar(0.55); return; }
    // 왼쪽 글 상자와 겹치지 않도록: 장면 전체가 글 상자 오른쪽 ~ 화면 끝 사이에 들어오게 크기·위치 계산
    const hostR = host.getBoundingClientRect();
    const left = Math.max(...[...root.querySelectorAll('.aph-copy, .picker, .result')].map(e => e.getBoundingClientRect().right)) - hostR.left + 40;
    const right = w - 30;
    const pts = [[-2.9, 3.6, -0.9], [-2.9, 1.2, -0.9], [-1.9, 0.0, 1.0], [-1.9, 5.4, -2.8], [3.9, 5.4, -2.8], [3.5, 3.8, -1.0], [3.3, 0.1, 1.5], [2.2, -0.1, 1.2]];
    const pv = new THREE.Vector3();
    const span = (sc, bx) => { let mn = 1e9, mx = -1e9, top = 1e9; world.position.set(bx, -0.1, 0); world.scale.setScalar(sc); world.updateMatrixWorld(true);
      pts.forEach(p => { pv.set(...p).applyMatrix4(world.matrixWorld).project(cam); const x = (pv.x + 1) / 2 * w, y = (-pv.y + 1) / 2 * h; mn = Math.min(mn, x); mx = Math.max(mx, x); top = Math.min(top, y); }); return [mn, mx, top]; };
    let best = [0.5, 3];
    for (let sc = 0.85; sc >= 0.42; sc -= 0.03) {
      let ok = false;
      for (let bx = -1; bx <= 7; bx += 0.1) { const [mn, mx, top] = span(sc, bx); if (mn >= left && mx <= right && top > 16) { best = [sc, bx]; ok = true; break; } }
      if (ok) break;
    }
    baseX = best[1]; world.scale.setScalar(best[0]); world.position.set(baseX, -0.1, 0);
  }
  addEventListener('resize', size); size(); document.fonts.ready.then(size); const sizeT = setTimeout(size, 600);

  /* ───────── 6. 매 장면 ───────── */
  const clock = new THREE.Clock(); const v = new THREE.Vector3();
  renderer.setAnimationLoop(() => {
    if (!visible) { clock.getDelta(); return; }
    const raw = Math.min(clock.getDelta(), 0.25); const dt = Math.min(raw, 0.05); clockT += raw; const t = clockT;
    jobs = jobs.filter(j => (t >= j.at ? (j.fn(), false) : true));
    floor.material.uniforms.t.value = t;
    world.rotation.y += ((-0.32 + mx * 0.22) - world.rotation.y) * 0.04;
    world.rotation.x += ((my * 0.05) - world.rotation.x) * 0.04;

    agents.forEach(a => {
      a.g.position.y = a.pos.y + Math.sin(t * 1.6 + a.seed) * 0.09;
      v.set(a.g.position.x * 0.3, 1.4, 7).sub(a.g.position); a.g.rotation.y += (Math.atan2(v.x, v.z) - world.rotation.y * 0.5 - a.g.rotation.y) * 0.08;
      a.g.rotation.z = Math.sin(t * 1.1 + a.seed) * 0.05;
      // 일할 때: 두 손으로 타닥타닥, 고개 까딱 / 쉴 때: 손 살랑
      if (a.busyT) { a.arms[0].rotation.x = -1.2 + Math.sin(t * 16 + a.seed) * 0.35; a.arms[1].rotation.x = -1.2 + Math.cos(t * 16 + a.seed) * 0.35; a.head.rotation.x = 0.12 + Math.sin(t * 5) * 0.05; }
      else { a.arms[0].rotation.x += (Math.sin(t * 2 + a.seed) * 0.15 - a.arms[0].rotation.x) * 0.1; a.arms[1].rotation.x += (-Math.sin(t * 2 + a.seed) * 0.15 - a.arms[1].rotation.x) * 0.1; a.head.rotation.x *= 0.9; }
      a.head.rotation.z = Math.sin(t * 1.3 + a.seed) * 0.08;
      a.blink -= dt; const closed = a.blink < 0.12; a.eyes.forEach(e => e.scale.y = closed ? 0.15 : 1); if (a.blink < 0) a.blink = 2.5 + Math.random() * 3;
      a.bulbM.color.setHex(a.color).multiplyScalar(a.busyT ? 1.2 + Math.sin(t * 12) * 0.4 : 1);
      if (a.hop > 0) { a.hop = Math.max(0, a.hop - dt * 2); a.g.position.y += Math.sin(a.hop * Math.PI) * 0.35; }
      a.jet.material.opacity = a.busyT ? 0.6 : 0.35;
      a.g.getWorldPosition(v); v.y += 1.05 * world.scale.y; v.project(cam);
      a.el.style.left = ((v.x + 1) / 2 * host.clientWidth) + 'px'; a.el.style.top = ((-v.y + 1) / 2 * host.clientHeight) + 'px';
    });

    beams.forEach(b => {
      b.mat.opacity += ((b.on ? 1 : 0.22) - b.mat.opacity) * 0.08;
      b.line.material.opacity += ((b.on ? 0.35 : 0.1) - b.line.material.opacity) * 0.08;
      const sp = b.on ? 0.55 : 0.12;
      for (let i = 0; i < b.ts.length; i++) { b.ts[i] = (b.ts[i] + dt * sp) % 1; b.curve.getPoint(b.ts[i], v); b.pos.set([v.x, v.y, v.z], i * 3); }
      b.geo.attributes.position.needsUpdate = true;
    });

    shards.forEach(sh => {
      if (sh.fly) {
        const k = ease((t - sh.fly.t0) / 0.9);
        sh.m.position.lerpVectors(sh.fly.from, sh.fly.to, k); sh.m.scale.setScalar(1 - k * 0.9); sh.m.material.opacity = 0.85 * (1 - k * 0.8);
        if (k >= 1) { if (!sh.fly.back) sh.fly = { t0: t + 1.6, from: sh.fly.to.clone(), to: sh.home.clone(), back: true }; else { sh.fly = null; sh.m.scale.setScalar(1); sh.m.material.opacity = 0.85; } }
        if (sh.fly && sh.fly.back && t >= sh.fly.t0) { const kb = ease((t - sh.fly.t0) / 1.2); sh.m.position.lerpVectors(sh.fly.from, sh.fly.to, kb); sh.m.scale.setScalar(0.1 + kb * 0.9); sh.m.material.opacity = 0.17 + kb * 0.68; }
      } else {
        sh.m.position.set(sh.home.x + Math.sin(t * 0.4 + sh.seed) * 0.05, sh.home.y + Math.sin(t * 0.7 + sh.seed) * 0.08, sh.home.z);
      }
      sh.m.lookAt(cam.position.x - world.position.x, cam.position.y, cam.position.z);
    });

    slabs.forEach((sl, i) => {
      const k = ease((t - sl.t0) / sl.dur);
      sl.g.position.lerpVectors(sl.from, sl.target, k);
      sl.g.position.y = sl.target.y * k + sl.from.y * (1 - k) + Math.sin(k * Math.PI) * 0.6 + Math.sin(t * 1.3 + i) * 0.015;
      sl.g.scale.setScalar(0.05 + k * 0.95);
      sl.g.rotation.y = (1 - k) * 1.2 + Math.sin(t * 0.6) * 0.04;
      sl.edge.material.opacity = 0.5 + 0.4 * Math.abs(Math.sin(t * 2 + i));
    });
    // 떠나는 블록: 위로 흩어지며 사라짐
    gone = gone.filter(sl => { const k = (t - sl.leave) / 0.8; if (k >= 1) { world.remove(sl.g); return false; }
      sl.g.position.y += dt * 3; sl.g.position.x += dt * (sl.target.y - 1) * 2; sl.g.scale.setScalar(1 - k * 0.7);
      sl.box.material.opacity = 1 - k; sl.front.material.opacity = 1 - k; sl.edge.material.opacity = 0.9 * (1 - k); return true; });
    composer.render();
  });

  /* ───────── 7. 처음 들어왔을 때 시연 ───────── */
  let demoT; document.fonts.ready.then(() => { demoT = setTimeout(() => build(sel, false), 900); });
  // 화면 밖으로 스크롤하면 그리기 멈춤
  let visible = true; const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(host);
  return () => {
    renderer.setAnimationLoop(null); io.disconnect(); clearTimeout(demoT); clearTimeout(sizeT); logTimers.forEach(clearTimeout);
    removeEventListener('resize', size); removeEventListener('pointermove', onMove);
    scene.traverse(o => { o.geometry && o.geometry.dispose(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach(x => { x.map && x.map.dispose(); x.dispose(); }); });
    composer.dispose && composer.dispose(); renderer.dispose(); renderer.domElement.remove(); labelsHost.innerHTML = '';
  };

}

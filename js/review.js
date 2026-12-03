// 오답의 재발견 1일차(2026.11.27) 복기 — 연수 사이트 math-1127 의 common.js·odap-guide.js 내용을 정적으로 옮김
import { DATA } from './data.js';
import { FLOW } from './flow.js';

const RED = '#e84118', BLUE = '#17b5e2', YEL = '#e0a800', GRN = '#2e9a5c';
const CALC_COPY = 'https://docs.google.com/spreadsheets/d/1sAgBDU3gAdeaX3Yb-vj_kUcr8O6iFQ0tOwA9cEzLvyw/copy';
// 11/27 대회 결과(계산왕 앱 기록으로 계산: 정답 100점 + 먼저 맞힌 순 가산점, 동점이면 걸린 시간 합이 짧은 순) — 이름 가운데 글자는 O
const CALC_WIN = [['1등', '장O환', '2문제 · 217점'], ['2등', '조O진', '1문제 · 110점(23초)']];

function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'style') e.style.cssText = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}
const emo = (code) => `emoji/${code}.svg`;

// ---------- 단계 (연수 당일 9단계 + 자료 모음) ----------
const STEPS = [
  { id: 'mood', no: 1, short: '출석·기분', part: '시작', c: YEL, title: '출석 체크 & 나의 기분', tag: '시작 · 사회정서학습(SEL)',
    desc: '연수를 시작하며 지금 기분과 그 기분을 나타내는 감정 낱말, 몸 상태, 점심 식사 여부를 나눴어요. 교실에서 수업을 여는 사회정서학습 활동으로 그대로 쓸 수 있어요.' },
  { id: 'calc', no: 2, short: '계산왕', part: '여는 활동', c: RED, title: '계산왕 뽑기 대회', tag: '기존 대회를 새로운 방식으로',
    desc: '종이로 하던 계산 대회를 실시간 누적 점수 앱으로 바꾼 사례예요. 인천수학축전에서 쓴 실제 앱으로 직접 참가해 보았어요(연수 기록은 연수 뒤 지워요). 우리 학교에서는 구글 시트판 사본으로 바로 운영할 수 있어요.',
    links: [
      { label: '계산왕 대회 화면 (인천수학축전 앱)', sub: 'han.gl/수학축전계산왕', url: 'https://imf12-calcking.web.app', emoji: '1f3c6', ext: true },
      { label: '우리 학교용 계산왕 시트 사본 만들기', sub: 'han.gl/계산왕시트사본 · 구글 계정 필요', url: CALC_COPY, emoji: '1f4c4', ext: true }] },
  { id: 'intro', no: 3, short: '사업 소개', part: '오답의 재발견', c: BLUE, title: '오답의 재발견 사업 소개', tag: '1일차 · 오답의 재발견',
    desc: '한국과학창의재단 「오답의 재발견」 운영학교로 1학년 10개 반과 함께한 한 학기를 소개했어요. 오답을 학생 생각의 기록으로 모으고, 오개념을 진단하고, 처방 수업으로 되돌려 주는 흐름이에요.',
    links: [{ label: '오답의 재발견 사업 소개 페이지', sub: '하루 수업 루틴 · 플랫폼 · 교사 화면 · 데이터', url: 'intro/index.html', emoji: '1f50e' }] },
  { id: 'exp1', no: 4, short: '체험① 참여 장치', part: '학생이 되어 보기', c: GRN, title: '수업 체험① 출석·오늘의 퀴즈·사전 진단·질문하기', tag: '1일차 · 학생이 되어 보기', flow: true },
  { id: 'rotation', no: 5, short: '체험② 회전체', part: '학생이 되어 보기', c: RED, title: '수업 체험② 회전체 만들기 본 수업', tag: '1일차 · 본 수업', flow: true },
  { id: 'live', no: 6, short: '체험③ 1차시', part: '학생이 되어 보기', c: BLUE, title: '수업 체험③ 개발 수업지도안 1차시', tag: '1일차 · 수집한 오개념으로 처방하기', flow: true },
  { id: 'analysis', no: 7, short: '사전 진단', part: '학생이 되어 보기', c: YEL, title: '회전체 사전 진단 참여하기', tag: '1일차 · 오개념 모으기', flow: true },
  { id: 'diary', no: 8, short: '일기 쓰기', part: '학생이 되어 보기', c: GRN, title: '수학 일기 쓰기', tag: '1일차 · 배운 것 돌아보기', flow: true },
  { id: 'video', no: 9, short: '영상 시청', part: '마무리', c: RED, title: '오답의 재발견 한 학기 영상', tag: '마무리 · 함께 보기',
    desc: '한 학기 동안의 오답의 재발견 수업을 2분 30초로 정리한 영상이에요(앱 화면은 연수용 시험 서버의 가상 학생 계정). 짧은 주소 han.gl/오답의재발견영상' },
  { id: 'links', no: 10, short: '자료·짧은 주소', part: '모아 보기', c: BLUE, title: '오늘 쓴 자료 · 짧은 주소 모음', tag: '우리 학교로 가져가기',
    desc: '연수에서 보여 드린 도구와 자료를 짧은 주소로 모았어요. 주소를 눌러 열거나 [복사]로 학생·동료에게 바로 나눠 주세요.' },
];

// han.gl 짧은 주소 모음 (11/27 정리 — 그림판3D·AR3D·수학축전계산왕·261128 은 원래 있던 것, 회전체AR샘플·계산왕시트사본·오답의재발견영상은 11/27 새로 만듦)
const SHORTS = [
  ['261127', '이 복기 사이트', '1일차 「오답의 재발견」을 다시 보기', 'https://han.gl/261127'],
  ['261128', '2일차 복기 사이트', '11/28(토) 「나의 2026학년도 수업 이야기」를 다시 보기', 'https://han.gl/261128'],
  ['오답의재발견영상', '오답의 재발견 한 학기 영상', '유튜브 2분 30초', 'https://han.gl/오답의재발견영상'],
  ['그림판3D', '그림판 3D', '회전체 활동지 38쪽 · 3D 모델(GLB)에 색칠하기', 'https://han.gl/그림판3D'],
  ['AR3D', 'GLB AR 뷰어', '내 3D 작품 파일을 휴대폰에서 AR로 띄우기', 'https://han.gl/AR3D'],
  ['회전체AR샘플', '회전체 작품 AR 갤러리', '활동지 40쪽 · 구월중 1학년 7반 학생 작품 샘플', 'https://han.gl/회전체AR샘플'],
  ['수학축전계산왕', '계산왕 대회 앱', '인천수학축전 실시간 누적 점수 앱', 'https://han.gl/수학축전계산왕'],
  ['계산왕시트사본', '우리 학교용 계산왕 시트', '구글 시트 사본 만들기(앱스 스크립트 포함)', 'https://han.gl/계산왕시트사본'],
];

const MOODS = [
  { label: '아주 좋아요!', emoji: '1f604', color: '#3db271' }, { label: '좋아요!', emoji: '1f642', color: '#84cc16' },
  { label: '괜찮아요!', emoji: '1f610', color: '#eab308' }, { label: '어려움을 겪고 있어요!', emoji: '1f61f', color: '#f97316' },
  { label: '기분이 좋지 않아요!', emoji: '1f622', color: '#e7464c' }];
const HEALTH = [
  { label: '아주 좋아요!', emoji: '1f4aa', color: '#3db271' }, { label: '좋아요!', emoji: '1f642', color: '#84cc16' },
  { label: '괜찮아요!', emoji: '1f610', color: '#eab308' }, { label: '조금 불편해요!', emoji: '1f912', color: '#f97316' },
  { label: '몸이 좋지 않아요!', emoji: '1f915', color: '#e7464c' }];

// ---------- 그리기 ----------
const shotCount = Object.values(FLOW).reduce((a, f) => a + f.secs.reduce((b, s) => b + s.shots.length, 0) + f.teach.shots.length, 0);
document.getElementById('stats').append(
  ...[[DATA.people, '명 사이트 참여'], [9, '단계'], [shotCount, '장 앱 화면'], [SHORTS.length, '개 짧은 주소']]
    .map(([n, t]) => el('div', {}, el('b', {}, String(n)), el('span', {}, t))));

const toc = document.getElementById('toc');
for (const s of STEPS) toc.append(el('a', { href: '#' + s.id, style: `--c:${s.c}` }, el('span', { class: 'no' }, s.no), el('span', {}, s.short, el('span', { class: 'part' }, s.part))));

const box = document.getElementById('steps');
for (const s of STEPS) {
  const f = FLOW[s.id];
  const card = el('section', { class: 'card', id: s.id, style: `--c:${s.c}` },
    el('div', { class: 'step-head' }, el('div', { class: 'step-no' }, s.no), el('span', { class: 'step-tag' }, s.tag), el('h2', {}, s.title)),
    s.desc ? el('p', { class: 'desc' }, s.desc) : null,
    f ? el('p', { class: 'flow-intro' }, f.intro) : null);
  if (s.links) card.append(toolList(s.links));
  if (f) card.append(...flowPart(f));
  const extra = { mood: moodPart, calc: calcPart, video: videoPart, links: linksPart }[s.id];
  if (extra) card.append(...[].concat(extra()));
  box.append(card);
}

function toolList(links) {
  return el('div', { class: 'tools' }, links.map((l) => {
    const inner = [el('img', { src: emo(l.emoji), alt: '' }), el('span', {}, l.label, l.sub ? el('small', {}, l.sub) : null), el('span', { class: 'go', 'aria-hidden': 'true' }, l.ext ? '↗' : '▶')];
    if (l.ext) return el('a', { class: 'tool', href: l.url, target: '_blank', rel: 'noopener' }, inner);
    return el('button', { class: 'tool', type: 'button', onclick: () => openViewer(l.label, l.url) }, inner);
  }));
}

function shots(list) {
  return el('div', { class: 'shots' }, list.map(([src, cap]) => el('figure', {},
    el('img', { src, alt: cap, loading: 'lazy', onclick: () => zoom(src) }), el('figcaption', {}, cap))));
}
function flowPart(f) {
  return [
    ...f.secs.map((sec) => el('div', { class: 'flow-sec' }, el('h3', {}, sec.h), el('ol', {}, sec.steps.map((t) => el('li', {}, t))), shots(sec.shots))),
    el('div', { class: 'flow-teach' }, el('h3', {}, '👩‍🏫 교사 화면에서는'), el('p', {}, f.teach.text), shots(f.teach.shots)),
  ];
}

function bars(items, counts, total) {
  const max = Math.max(1, ...counts);
  return el('div', { class: 'bars' }, items.map((it, i) => el('div', { class: 'bar-row' },
    el('img', { src: emo(it.emoji), alt: '' }), el('div', {}, it.label),
    el('div', { class: 'bar-track' }, el('div', { class: 'bar-fill', style: `width:${(counts[i] / max) * 100}%;background:${it.color}` })),
    el('div', { class: 'bar-num' }, counts[i] ? `${counts[i]}명 · ${Math.round((counts[i] / total) * 100)}%` : '0'))));
}

function moodPart() {
  const m = DATA.mood;
  const words = Object.entries(m.words).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko'));
  const max = words.length ? words[0][1] : 1;
  return [
    el('div', { class: 'moods', 'aria-label': '기분 선택지' }, MOODS.map((x) => el('span', {}, el('img', { src: emo(x.emoji), alt: '' }), x.label))),
    el('div', { class: 'result' }, el('h3', {}, `금요일 오후 우리의 기분 (${m.n}명)`),
      el('div', { class: 'two' },
        el('div', {}, el('h4', {}, '지금 기분'), bars(MOODS, m.mood, m.n), el('h4', { style: 'margin-top:12px' }, '몸 상태'), bars(HEALTH, m.health, m.n)),
        el('div', {}, el('h4', {}, '고른 감정 낱말'), el('div', { class: 'cloud' }, words.map(([w, n]) =>
          el('span', { style: `font-size:${15 + (max > 1 ? ((n - 1) / (max - 1)) * 12 : 4)}px;color:#2e9a5c;border-color:#3db271` }, w, n > 1 ? el('sup', {}, String(n)) : null))),
          el('h4', { style: 'margin-top:12px' }, '점심 식사'), el('p', { style: 'margin:4px 0' }, `먹었어요 ${m.meal[0]}명 · 아직이에요 ${m.meal[1]}명`))),
      el('p', { class: 'note' }, '한 주를 마치는 금요일 오후, ‘감사함’과 ‘침착함’이 가장 많았어요.')),
  ];
}

function calcPart() {
  return [el('div', { class: 'winners' }, el('b', {}, '🏆 오늘의 계산왕'),
    ...CALC_WIN.map(([r, n, d]) => el('span', { class: 'win' }, el('em', {}, r), ` ${n} 선생님 `, el('small', {}, d)))),
  el('div', { class: 'prizes' },
    ...[['1등', '알지오매스 활용 문항디자인', 'img/book-item-design.jpg', 'https://product.kyobobook.co.kr/detail/S000218972927'],
        ['2등', '알지오매스 활용 중학교 수학 프로젝트 활동', 'img/book-project.jpg', 'https://product.kyobobook.co.kr/detail/S000213104896']]
      .map(([r, t, img, url]) => el('a', { class: 'prize', href: url, target: '_blank', rel: 'noopener' }, el('img', { src: img, alt: '' }),
        el('div', {}, el('b', {}, `🎁 ${r} 선물 · ${CALC_WIN.find((w) => w[0] === r)[1]} 선생님`), el('br'), `『${t}』`))))];
}

function videoPart() {
  return [
    el('div', { class: 'video' }, el('iframe', { src: 'https://www.youtube-nocookie.com/embed/JmQ2W5dnmSY?rel=0', title: '오답의 재발견 한 학기 영상', allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, loading: 'lazy' })),
    el('p', { class: 'note' }, '영상이 안 열리면 ', el('a', { href: 'https://youtu.be/JmQ2W5dnmSY', target: '_blank', rel: 'noopener' }, '유튜브에서 보기 ↗')),
  ];
}

function linksPart() {
  return [
    el('table', { class: 'short-table' },
      el('thead', {}, el('tr', {}, el('th', {}, '짧은 주소'), el('th', {}, '무엇'), el('th', {}, '설명'), el('th', {}, ''))),
      el('tbody', {}, SHORTS.map(([alias, what, note, url]) => el('tr', {},
        el('td', {}, el('a', { class: 'sl', href: url, target: '_blank', rel: 'noopener' }, 'han.gl/' + alias)),
        el('td', {}, what), el('td', {}, el('small', {}, note)),
        el('td', {}, el('button', { class: 'copy-b', type: 'button', onclick: (e) => copy(url, e.target) }, '복사')))))),
    el('p', { class: 'note' }, '오답의 재발견 앱은 학교 학생 계정으로 운영하는 학교 전용 서비스라 주소를 싣지 않았어요. 연수 때 쓴 체험 계정·연수용 시험 서버는 연수가 끝나면 정리해요.'),
  ];
}

function copy(text, btn) {
  const done = () => { btn.textContent = '복사됨'; setTimeout(() => (btn.textContent = '복사'), 1500); };
  (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(done).catch(() => {
    const t = el('textarea', {}, text); document.body.append(t); t.select();
    try { document.execCommand('copy'); done(); } catch { /* 무시 */ } t.remove();
  });
}

// ---------- 보기 창 ----------
const viewer = document.getElementById('viewer'), frame = document.getElementById('viewer-frame');
let lastFocus = null;
function openViewer(title, url) {
  lastFocus = document.activeElement;
  document.getElementById('viewer-title').textContent = title;
  document.getElementById('viewer-new').href = url;
  frame.src = url;
  viewer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('viewer-close').focus();
}
function closeViewer() {
  viewer.classList.add('hidden'); frame.src = 'about:blank'; document.body.style.overflow = '';
  lastFocus?.focus();
}
document.getElementById('viewer-close').addEventListener('click', closeViewer);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!viewer.classList.contains('hidden')) closeViewer(); document.querySelector('.zoom')?.remove(); } });
function zoom(src) {
  const z = el('div', { class: 'zoom', onclick: () => z.remove() }, el('img', { src, alt: '' }));
  document.body.append(z);
}

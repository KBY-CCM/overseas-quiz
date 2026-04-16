/* ============================================================
 * 해외 / 국내 맞추기 퀴즈 - script.js
 * ============================================================
 *
 * 동작 방식:
 *   1) 먼저 quizzes.json 을 fetch 로 읽어봄 (GitHub Pages / 로컬 서버에서 동작)
 *   2) fetch 가 실패하면 (file:// 로 직접 열린 경우 CORS 로 실패)
 *      아래 인라인 QUIZZES 배열을 대신 사용
 *
 * → 즉, index.html 을 더블클릭으로 열어도 동작하고,
 *   GitHub Pages 에 올려도 동작합니다.
 *
 * 문제 목록을 바꿀 때는 quizzes.json 과 아래 QUIZZES 배열 두 곳 모두
 * 똑같이 맞춰주세요. (또는 GitHub Pages 만 쓸 거면 quizzes.json 만 고쳐도 됨)
 * ============================================================ */

/* ---------- 인라인 폴백 데이터 (file:// 로 열었을 때용) ---------- */
const QUIZZES = [
  { "id": "01", "questionFile": "01_KR_busan1.jpg",           "answerFile": "01.jpg" },
  { "id": "02", "questionFile": "02_OV_osaka1.jpg",           "answerFile": "02.jpg" },
  { "id": "03", "questionFile": "03_KR_joongrang.jpg",        "answerFile": "03.jpg" },
  { "id": "04", "questionFile": "04_OV_Hokkaido_otaru.jpg",   "answerFile": "04.jpg" },
  { "id": "05", "questionFile": "05_KR_Damyang.jpg",          "answerFile": "05.jpg" },
  { "id": "06", "questionFile": "06_OV_Kyoto.jpg",            "answerFile": "06.jpg" },
  { "id": "07", "questionFile": "07_OV_BARCELLONA.jpg",       "answerFile": "07.jpg" },
  { "id": "08", "questionFile": "08_KR_BUSAN2.jpg",           "answerFile": "08.jpg" },
  { "id": "09", "questionFile": "09_KR_KWANGJU.jpg",          "answerFile": "09.jpg" },
  { "id": "10", "questionFile": "10_OV_HOKKAIDO.jpg",         "answerFile": "10.jpg" },
  { "id": "11", "questionFile": "11_OV_GERMANY.jpg",          "answerFile": "11.jpg" },
  { "id": "12", "questionFile": "12_KR_GERMANTOWN.jpg",       "answerFile": "12.jpg" },
  { "id": "13", "questionFile": "13_KR_DAMYANG2.jpg",         "answerFile": "13.jpg" },
  { "id": "14", "questionFile": "14_OV_SWISS.jpg",            "answerFile": "14.jpg" },
  { "id": "15", "questionFile": "15_KR_YOUNGWORL.jpg",        "answerFile": "15.jpg" },
  { "id": "16", "questionFile": "16_OV_AMERICA.jpg",          "answerFile": "16.jpg" },
  { "id": "17", "questionFile": "17_OV_GERMAN.jpg",           "answerFile": "17.jpg" },
  { "id": "18", "questionFile": "18_KR_DAEKJWANRYEONG1.jpg",  "answerFile": "18.jpg" },
  { "id": "19", "questionFile": "19_KR_DAEKJWANRYEONG2.jpg",  "answerFile": "19.jpg" },
  { "id": "20", "questionFile": "20_KR_JECHONE.jpg",          "answerFile": "20.jpg" },
  { "id": "21", "questionFile": "21_KR_ICSAN.jpg",            "answerFile": "21.jpg" },
  { "id": "22", "questionFile": "22_KR_BUSAN.jpg",            "answerFile": "22.jpg" },
  { "id": "23", "questionFile": "23_KR_KUNSAN.jpg",           "answerFile": "23.jpg" },
  { "id": "24", "questionFile": "24_KR_KOCHANG.jpg",          "answerFile": "24.jpg" },
  { "id": "25", "questionFile": "25_OV_SWISS.jpg",            "answerFile": "25.jpg" },
  { "id": "26", "questionFile": "26_KR_SEOUL.jpg",            "answerFile": "26.jpg" },
  { "id": "27", "questionFile": "27_KR_SEOULYANGJAE.jpg",     "answerFile": "27.jpg" },
  { "id": "28", "questionFile": "28_KR_PAJU.jpg",             "answerFile": "28.jpg" },
  { "id": "29", "questionFile": "29_OV_GERMAN.jpg",           "answerFile": "29.jpg" },
  { "id": "30", "questionFile": "30_KR_KWACHEON.jpg",         "answerFile": "30.jpg" },
  { "id": "31", "questionFile": "31_OV_BELGIER.jpg",          "answerFile": "31.jpg" },
  { "id": "32", "questionFile": "32_KR_MAGOK.jpg",            "answerFile": "32.jpg" },
  { "id": "33", "questionFile": "33_KR_NAMHAE.jpg",           "answerFile": "33.jpg" },
  { "id": "34", "questionFile": "34_KR_JEJU.jpg",             "answerFile": "34.jpg" },
  { "id": "35", "questionFile": "35_OV_AMERICA.jpg",          "answerFile": "35.jpg" },
  { "id": "36", "questionFile": "36_OV_ITALIA.jpg",           "answerFile": "36.jpg" },
  { "id": "37", "questionFile": "37_KR_JONRO.jpg",            "answerFile": "37.jpg" },
  { "id": "38", "questionFile": "38_KR_PAJU2.jpg",            "answerFile": "38.jpg" },
  { "id": "39", "questionFile": "39_OV_SWISS.jpg",            "answerFile": "39.jpg" },
  { "id": "40", "questionFile": "40_KR_PYEONGCHANG.jpg",      "answerFile": "40.jpg" },
  { "id": "41", "questionFile": "41_KR_HADONG.jpg",           "answerFile": "41.jpg" },
  { "id": "42", "questionFile": "42_OV_SWISS.jpg",            "answerFile": "42.jpg" },
  { "id": "43", "questionFile": "43_OV_CHINA.jpg",            "answerFile": "43.jpg" },
  { "id": "44", "questionFile": "44_OV_JAPAN.jpg",            "answerFile": "44.jpg" },
  { "id": "45", "questionFile": "45_KR_SEOCHEON.jpg",         "answerFile": "45.jpg" },
  { "id": "46", "questionFile": "46_KR_IKSAN.jpg",            "answerFile": "46.jpg" },
  { "id": "47", "questionFile": "47_KR_DANYANG.jpg",          "answerFile": "47.jpg" },
  { "id": "48", "questionFile": "48_OV_TAIWAN.jpg",           "answerFile": "48.jpg" },
  { "id": "49", "questionFile": "49_OV_KYOTO.jpg",            "answerFile": "49.jpg" },
  { "id": "50", "questionFile": "50_OV_HIMEJI.jpg",           "answerFile": "50.jpg" }
];

const QUIZ_DIR = 'QUIZ/';
const ANSWER_DIR = 'ANSWER/';
const HINT_ZOOM = 2.5;      // 돋보기 배율

/* ---------- 상태 ---------- */
const state = {
  all: [],          // 전체 문제 목록 (셔플됨)
  index: 0,         // 현재 문제 인덱스
  score: 0,         // 맞춘 개수
  answered: false,  // 현재 문제에 답했는지
  hintUsed: false,  // 현재 문제에서 힌트 사용 여부
};

/* ---------- DOM 참조 ---------- */
const el = {
  statusScreen:   document.getElementById('status-screen'),
  statusText:     document.getElementById('status-text'),
  quizScreen:     document.getElementById('quiz-screen'),
  resultScreen:   document.getElementById('result-screen'),

  score:          document.getElementById('score'),
  progress:       document.getElementById('progress'),
  total:          document.getElementById('total'),

  imageWrap:      document.getElementById('image-wrap'),
  quizImage:      document.getElementById('quiz-image'),
  lens:           document.getElementById('lens'),
  hintUsedBadge:  document.getElementById('hint-used-badge'),

  answerPanel:    document.getElementById('answer-panel'),
  answerResult:   document.getElementById('answer-result'),
  resultMark:     document.getElementById('result-mark'),
  resultText:     document.getElementById('result-text'),
  answerTag:      document.getElementById('answer-tag'),
  answerImage:    document.getElementById('answer-image'),

  choiceButtons:  document.getElementById('choice-buttons'),
  hintBtn:        document.getElementById('hint-btn'),
  nextBtn:        document.getElementById('next-btn'),

  finalScore:     document.getElementById('final-score'),
  finalTotal:     document.getElementById('final-total'),
  finalPercent:   document.getElementById('final-percent'),
  restartBtn:     document.getElementById('restart-btn'),
};

/* =================================================================
 * 유틸
 * ================================================================= */

// 배열 셔플 (Fisher-Yates)
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 파일명에서 국내/해외 태그와 지역명 추출
 *   "01_KR_busan1.jpg" → { tag: 'KR', place: 'busan1' }
 *   "02_OV_osaka1.jpg" → { tag: 'OV', place: 'osaka1' }
 */
function parseFileName(filename) {
  // 확장자 제거
  const base = filename.replace(/\.[^.]+$/, '');
  const parts = base.split('_');
  // 기대 형식: [숫자, KR|OV, 지역명, ...]
  let tag = null;
  let place = '';
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === 'KR' || parts[i] === 'OV') {
      tag = parts[i];
      place = parts.slice(i + 1).join('_');
      break;
    }
  }
  return { tag, place };
}

/* =================================================================
 * 데이터 로드
 * ================================================================= */
async function loadQuizzes() {
  let data = null;
  let source = '';

  // 1) 먼저 quizzes.json 을 fetch 로 시도 (http/https 환경)
  try {
    const res = await fetch('quizzes.json', { cache: 'no-store' });
    if (res.ok) {
      data = await res.json();
      source = 'quizzes.json';
    }
  } catch (e) {
    // file:// 에서는 여기로 떨어짐 (CORS / 'Failed to fetch')
    console.warn('fetch 실패, 인라인 QUIZZES 로 폴백합니다:', e.message);
  }

  // 2) fetch 가 실패했거나 결과가 비면 인라인 폴백 사용
  if (!Array.isArray(data) || data.length === 0) {
    data = QUIZZES;
    source = 'inline QUIZZES';
  }

  if (!Array.isArray(data) || data.length === 0) {
    el.statusText.textContent = '문제 데이터가 없습니다.';
    return;
  }

  console.log('[quiz] 문제 로드 완료:', data.length, '개 (' + source + ')');
  state.all = shuffle(data);
  state.index = 0;
  state.score = 0;
  el.total.textContent = state.all.length;
  el.statusScreen.classList.add('hidden');
  el.quizScreen.classList.remove('hidden');
  showQuestion();
}

/* =================================================================
 * 문제 표시
 * ================================================================= */
function showQuestion() {
  stopHint(); // 이전 문제 힌트 정리
  state.answered = false;
  state.hintUsed = false;

  const q = state.all[state.index];
  el.quizImage.src = QUIZ_DIR + q.questionFile;
  // 정답 유출 방지: alt/title 에 파일명이 노출되지 않도록 중립 값으로 고정
  el.quizImage.alt = 'quiz image';
  el.quizImage.title = '';

  // 점수 UI (progress = 지금까지 답한 문제 수)
  el.score.textContent = state.score;
  el.progress.textContent = state.index;

  // UI 리셋
  el.answerPanel.classList.add('hidden');
  el.nextBtn.classList.add('hidden');
  el.hintUsedBadge.classList.add('hidden');
  el.hintBtn.disabled = false;
  el.hintBtn.textContent = '힌트 (돋보기)';

  // 선택 버튼 리셋
  const btns = el.choiceButtons.querySelectorAll('.btn');
  btns.forEach(b => {
    b.disabled = false;
    b.classList.remove('picked', 'faded');
  });
}

/* =================================================================
 * 답 처리
 * ================================================================= */
function handleChoice(choice) {
  if (state.answered) return;
  state.answered = true;

  const q = state.all[state.index];
  const { tag } = parseFileName(q.questionFile);
  const isCorrect = (choice === tag);
  if (isCorrect) state.score++;

  // 버튼 상태
  const btns = el.choiceButtons.querySelectorAll('.btn');
  btns.forEach(b => {
    b.disabled = true;
    if (b.dataset.choice === choice) b.classList.add('picked');
    if (b.dataset.choice !== tag) b.classList.add('faded');
  });

  // 정답 패널 구성
  el.answerResult.classList.remove('correct', 'wrong');
  el.answerResult.classList.add(isCorrect ? 'correct' : 'wrong');
  el.resultMark.textContent = isCorrect ? '○' : '✕';
  el.resultText.textContent = isCorrect ? '정답!' : '오답';

  el.answerTag.classList.remove('kr', 'ov');
  if (tag === 'KR') {
    el.answerTag.classList.add('kr');
    el.answerTag.textContent = '국내';
  } else if (tag === 'OV') {
    el.answerTag.classList.add('ov');
    el.answerTag.textContent = '해외';
  } else {
    el.answerTag.textContent = '?';
  }

  el.answerImage.src = ANSWER_DIR + q.answerFile;
  el.answerImage.alt = '정답 ' + q.id;

  // 점수 업데이트
  el.score.textContent = state.score;
  el.progress.textContent = state.index + 1;

  // 힌트 종료 (답 후엔 돋보기 그만)
  stopHint();
  el.hintBtn.disabled = true;

  // 패널/버튼 표시
  el.answerPanel.classList.remove('hidden');
  el.nextBtn.classList.remove('hidden');
}

/* =================================================================
 * 다음 문제 / 종료
 * ================================================================= */
function goNext() {
  state.index++;
  if (state.index >= state.all.length) {
    showResult();
  } else {
    showQuestion();
  }
}

function showResult() {
  el.quizScreen.classList.add('hidden');
  el.resultScreen.classList.remove('hidden');
  el.finalScore.textContent = state.score;
  el.finalTotal.textContent = state.all.length;
  const pct = Math.round((state.score / state.all.length) * 100);
  el.finalPercent.textContent = pct + '%';
}

function restart() {
  state.all = shuffle(state.all);
  state.index = 0;
  state.score = 0;
  el.resultScreen.classList.add('hidden');
  el.quizScreen.classList.remove('hidden');
  showQuestion();
}

/* =================================================================
 * 힌트 (돋보기)
 * ================================================================= */
function startHint() {
  if (state.hintUsed || state.answered) return;
  state.hintUsed = true;

  el.hintUsedBadge.classList.remove('hidden');
  el.hintBtn.disabled = true;
  el.hintBtn.textContent = '힌트 사용중…';

  // 렌즈 배경: 현재 이미지로 설정 (원본 해상도 기준 확대)
  const src = el.quizImage.currentSrc || el.quizImage.src;
  el.lens.style.backgroundImage = 'url("' + src + '")';
  el.lens.classList.add('active');

  // 렌즈 움직임 이벤트 연결 (답을 고를 때까지 계속 활성)
  el.imageWrap.addEventListener('mousemove', moveLens);
  el.imageWrap.addEventListener('mouseleave', hideLensPos);
  el.imageWrap.addEventListener('touchstart', moveLensTouch, { passive: false });
  el.imageWrap.addEventListener('touchmove',  moveLensTouch, { passive: false });
}

function stopHint() {
  el.lens.classList.remove('active');

  el.imageWrap.removeEventListener('mousemove', moveLens);
  el.imageWrap.removeEventListener('mouseleave', hideLensPos);
  el.imageWrap.removeEventListener('touchstart', moveLensTouch);
  el.imageWrap.removeEventListener('touchmove',  moveLensTouch);

  if (state.hintUsed) {
    el.hintBtn.textContent = '힌트 사용됨';
    el.hintBtn.disabled = true;
  }
}

function hideLensPos() {
  // 마우스가 영역 밖으로 나가면 렌즈 자체는 유지하되 살짝 숨김 효과 원하면 여기에
  // 여기서는 위치만 유지
}

function moveLens(e) {
  const rect = el.imageWrap.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  positionLens(x, y, rect);
}

function moveLensTouch(e) {
  if (!e.touches || e.touches.length === 0) return;
  e.preventDefault(); // 스크롤 방지
  const t = e.touches[0];
  const rect = el.imageWrap.getBoundingClientRect();
  const x = t.clientX - rect.left;
  const y = t.clientY - rect.top;
  positionLens(x, y, rect);
}

function positionLens(x, y, rect) {
  const w = rect.width;
  const h = rect.height;

  // 영역 밖이면 무시
  if (x < 0 || y < 0 || x > w || y > h) return;

  // 렌즈 위치
  el.lens.style.left = x + 'px';
  el.lens.style.top = y + 'px';

  // 확대 배경 사이즈
  const bgW = w * HINT_ZOOM;
  const bgH = h * HINT_ZOOM;
  el.lens.style.backgroundSize = bgW + 'px ' + bgH + 'px';

  // 렌즈 중심이 원본의 (x, y) 위치가 되도록 배경 오프셋 계산
  const lensRect = el.lens.getBoundingClientRect();
  const lensW = lensRect.width || 180;
  const lensH = lensRect.height || 180;

  const bgX = -(x * HINT_ZOOM) + lensW / 2;
  const bgY = -(y * HINT_ZOOM) + lensH / 2;
  el.lens.style.backgroundPosition = bgX + 'px ' + bgY + 'px';
}

/* =================================================================
 * 이벤트 바인딩
 * ================================================================= */
function bindEvents() {
  el.choiceButtons.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const choice = btn.dataset.choice;
    if (choice) handleChoice(choice);
  });

  el.nextBtn.addEventListener('click', goNext);
  el.hintBtn.addEventListener('click', startHint);
  el.restartBtn.addEventListener('click', restart);

  // 정답 유출 방지: 문제 사진(QUIZ) 에 한해 드래그/우클릭 차단
  // (드래그 → 주소창 드롭 시 파일명 노출, 우클릭 → "이미지 주소 복사" 로 파일명 노출)
  el.quizImage.addEventListener('dragstart',   (e) => e.preventDefault());
  el.quizImage.addEventListener('contextmenu', (e) => e.preventDefault());
  // 돋보기 렌즈도 배경이미지에 문제 사진 URL 을 담고 있으니 동일하게 보호
  el.lens.addEventListener('dragstart',   (e) => e.preventDefault());
  el.lens.addEventListener('contextmenu', (e) => e.preventDefault());
}

/* =================================================================
 * 시작
 * ================================================================= */
bindEvents();
loadQuizzes();

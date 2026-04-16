# 해외 / 국내 맞추기 퀴즈

사진을 보고 **국내(한국)** 사진인지 **해외** 사진인지 맞추는 HTML + CSS + JavaScript(바닐라) 퀴즈 사이트.
빌드 도구 / Node.js / Python 서버 없이, `index.html` 하나로 GitHub Pages에서 바로 동작한다.

---

## 폴더 구조

```
overseas-quiz/
├── index.html
├── style.css
├── script.js
├── quizzes.json
├── QUIZ/      # 문제 사진 (01_KR_busan1.jpg, 02_OV_osaka1.jpg, ...)
└── ANSWER/    # 정답 사진 (01.jpg, 02.jpg, ...)
```

### 파일명 규칙

- `NN_KR_지역명.jpg` = 국내 문제 (예: `01_KR_busan1.jpg`)
- `NN_OV_지역명.jpg` = 해외 문제 (예: `02_OV_osaka1.jpg`)
- 앞 두 자리 `NN` 이 `ANSWER/NN.jpg` 정답 사진과 매칭
- `KR` / `OV` 뒤의 문자열(`busan1`, `osaka1` 등)이 정답 공개 시 지역명으로 표시됨

### quizzes.json

```json
[
  { "id": "01", "questionFile": "01_KR_busan1.jpg", "answerFile": "01.jpg" },
  { "id": "02", "questionFile": "02_OV_osaka1.jpg", "answerFile": "02.jpg" }
]
```

새로운 사진을 추가할 때마다 이 파일에 한 줄만 추가하면 됨.

---

## 로컬에서 테스트하기

### 권장: 간단한 로컬 서버로 열기
`file://` 로 직접 열면 브라우저 CORS 정책 때문에 `fetch('quizzes.json')` 이 막힌다.
아무 로컬 서버나 쓰면 된다. 예를 들어 VS Code 의 **Live Server** 확장이 가장 간편.

### 대안: 서버 없이 열고 싶다면
`script.js` 상단 주석의 **"대안 버전"** 설명대로
`quizzes.json` 내용을 `script.js` 안의 `const QUIZZES = [...]` 배열로 옮기면
`file://` 에서도 바로 동작한다.

---

## GitHub Pages 배포 (단계별)

### 1. GitHub 저장소 만들기
1. GitHub 에 로그인
2. 우측 상단 **+ → New repository**
3. 이름: `overseas-quiz` (원하는 이름)
4. **Public** 선택 (무료 계정은 Pages 사용하려면 Public)
5. **Create repository** 클릭

### 2. 파일 업로드
**방법 A — 웹에서 드래그 & 드롭**
1. 방금 만든 저장소의 빈 화면에서 **uploading an existing file** 링크 클릭
2. `index.html`, `style.css`, `script.js`, `quizzes.json`, `QUIZ/` 폴더, `ANSWER/` 폴더를 드래그
3. 하단 **Commit changes** 클릭

**방법 B — Git CLI**
```bash
cd overseas-quiz
git init
git add .
git commit -m "Initial quiz site"
git branch -M main
git remote add origin https://github.com/<사용자명>/overseas-quiz.git
git push -u origin main
```

### 3. GitHub Pages 활성화
1. 저장소 페이지에서 **Settings** 탭 이동
2. 왼쪽 메뉴에서 **Pages** 클릭
3. **Build and deployment → Source** 를 **Deploy from a branch** 로
4. **Branch** 를 **main / (root)** 으로 설정 후 **Save**
5. 1~2분 기다리면 상단에 사이트 URL 이 뜸:
   `https://<사용자명>.github.io/overseas-quiz/`

### 4. 접속 확인
해당 URL 로 접속해서 정상 동작하는지 확인.
이미지가 404 나면 `QUIZ/` / `ANSWER/` 폴더 이름 대소문자와 파일명이
`quizzes.json` 에 적힌 것과 **정확히** 일치하는지 확인하자.
(Linux 서버라 대소문자 구분함.)

### 5. 수정 & 재배포
파일을 바꾸고 커밋/푸시 하면 GitHub Pages 가 자동으로 재배포한다.

---

## 기능 요약

- 문제 사진 랜덤 출제
- 해외 / 국내 버튼으로 선택 → 정답 사진 + 지역명 공개
- 상단에 **맞춘 개수 / 진행한 문제 / 전체** 점수 표시
- **힌트(돋보기)**: 한 문제당 1회, 마우스/터치 위치 기준 확대 (답 고르면 자동 종료)
- 모든 문제 풀면 최종 점수 + **다시하기** 버튼 (랜덤 순서로 다시 시작)
- 모바일 반응형, 외부 라이브러리/CDN 사용 안 함

---

## 주의사항

- **이미지 파일 크기**: GitHub 저장소당 용량 제한이 있으니 사진은 리사이즈/압축해서 올리는 게 좋다 (한 장당 ~500KB 이하 권장).
- **파일명**: 공백이나 한글보다 영문/숫자/언더스코어만 쓰는 게 안전하다.
- **캐시**: GitHub Pages 는 CDN 캐시 때문에 업데이트가 바로 안 보일 수 있다. 브라우저 강력 새로고침(Ctrl+Shift+R) 하면 된다.

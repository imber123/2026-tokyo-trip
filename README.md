# 2026-tokyo-trip
2026년 12월 도쿄여행단을 위한 앱 — **https://imber123.github.io/2026-tokyo-trip/**

구글 Apps Script 주소(`…/exec`)로 열면 뜨는 구글 경고 문구 없이 같은 앱을 쓰기 위한 저장소예요.
화면(`index.html`)은 GitHub Pages가 보여 주고, 데이터는 지금처럼 구글 시트에 저장돼요.
`index.html` 위쪽의 `<meta name="tyo-api" …>` 줄이 Apps Script 웹앱 주소를 가리켜요.

## 처음 한 번만
1. **Apps Script**: 기존 프로젝트에 `Code_api.gs`를 새 스크립트 파일로 붙여넣고 저장.
   `배포 → 배포 관리 → 기존 웹앱 ✏️ → 버전: 새 버전 · 실행: 나 · 액세스: 모든 사용자 → 배포` (주소는 그대로).
2. **GitHub Pages**: 이 저장소 `Settings → Pages → Deploy from a branch → main / (root) → Save`.
3. 1~2분 뒤 위 주소를 열어 확인 → 앱 `설정`의 "친구들에게 보낼 앱 주소"에 저장 → `사용법`의 안내문을 카톡방에.

## 앱을 고칠 때
`index.html`만 바꾸면 1~2분 뒤 반영돼요. Apps Script는 다시 배포하지 않아도 돼요.
(Apps Script 웹앱 화면도 같은 `index.html`을 쓰는데, 그쪽은 `tyo-api` 줄이 없어도 돼요.)

> `/exec` 주소를 아는 사람은 누구나 데이터를 읽고 쓸 수 있어요. 이 저장소 주소는 카톡방 밖에 공유하지 마세요.

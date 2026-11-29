/**
 * 도쿄여행단 앱 — 바깥 주소(GitHub Pages)용 데이터 창구
 *
 * 기존 Apps Script 프로젝트에 이 파일을 "새 스크립트 파일"로 추가하세요.
 * 기존 Code.gs(doGet, getAll, getRev, write, resolveMapLink)는 그대로 둡니다.
 * 이 파일은 그 함수들을 POST로 부를 수 있게 이어 주기만 해요.
 *
 * 배포: 배포 → 배포 관리 → (기존 웹앱) 연필 → 버전: 새 버전 → 배포
 *       (실행: 나 / 액세스 권한: 모든 사용자) — 주소(/exec)는 바뀌지 않아요.
 */
var API_ALLOWED = ['getAll', 'getRev', 'write', 'resolveMapLink', 'placePhoto', 'getMapsKey'];

function doPost(e) {
  var out;
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (API_ALLOWED.indexOf(req.fn) < 0) throw new Error('unknown fn: ' + req.fn);
    var f = globalThis[req.fn];
    if (typeof f !== 'function') throw new Error('missing server function: ' + req.fn);
    out = { ok: true, result: f.apply(null, req.args || []) };
  } catch (err) {
    out = { ok: false, error: String((err && err.message) || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

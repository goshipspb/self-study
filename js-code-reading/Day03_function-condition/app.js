// Day 3 미니 연습: 가짜 순찰 결과로 글자를 만드는 함수
// 빈칸(____)을 채우고 Live Server로 열어서 버튼 3개를 눌러 봐

// ───── 1단계: 가짜 순찰 결과 3개 ─────
const noneResult = null;                                  // 아직 순찰한 적 없음
const okResult   = { count: 3, error: null };             // 3건 찾음, 에러 없음
const errResult  = { count: 0, error: { message: "로그인 필요" } };  // 에러 있음

// ───── 2단계: 결과를 받아서 화면 글자를 돌려주는 함수 ─────
function makeText(result) {
  // 빈칸 1: 결과가 없으면(null) 바로 끝내기 → "아직 순찰 전"
  if (!result) return "아직 순찰 전";

  // 빈칸 2, 3: 에러가 있으면 에러 메시지를, 메시지가 없으면 "알 수 없는 에러"
  //   - error가 null일 수도 있으니 안전하게 꺼내는 기호를 써
  const errMsg = result.error?.message || "알 수 없는 에러";
  // 빈칸 4: 에러가 있을 때만 일찍 끝내기
  if (result.error) return "🚨 " + errMsg;

  // 빈칸 5, 6: 삼항 — 0건이면 "새 글 없음", 아니면 "N건 찾음"
  return result.count === 0 ? "새 글 없음" : result.count + "건 찾음";
}

// ───── 3단계: 버튼 3개 연결 ─────
const resultEl = document.getElementById("result");

document.getElementById("btnNone").addEventListener("click", () => {
  resultEl.textContent = makeText(noneResult);
});
document.getElementById("btnOk").addEventListener("click", () => {
  resultEl.textContent = makeText(okResult);                 // 빈칸 7: 정상 결과 넣기
});
document.getElementById("btnErr").addEventListener("click", () => {
  resultEl.textContent = makeText(errResult);                 // 빈칸 8: 에러 결과 넣기
});

// ───── 도전 (선택) ─────
// okResult의 count를 0으로 바꿔서 "새 글 없음"이 나오는지 확인해 봐

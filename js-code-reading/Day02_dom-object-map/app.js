// 1단계: HTML 칸 3개 집어 오기
const codeEl = document.getElementById("code");     // 빈칸 5
const showEl = document.getElementById("show");     // 빈칸 6
const resultEl = document.getElementById("result");           // 빈칸 7: 메서드 이름

// 2단계: 상태 사전 객체
const STATUS_LABEL = {
  ok: "🟢 정상",
  login: "🔑 로그인 필요",                                    // 빈칸 8: 로그인 필요 라벨
  off: "⚪ 꺼짐",                                   // 빈칸 9: 키 이름
};

// 3단계: 코드를 받아서 라벨을 돌려주는 함수
function getLabel(code) {
  return STATUS_LABEL[code] || code;              // 빈칸 10, 11: 사전에 없으면 코드 그대로
}

// 4단계: 버튼을 누르면 실행
showEl.addEventListener("click", () => {             // 빈칸 12: 이벤트 이름
  const code = codeEl.value;                         // 빈칸 13: input에 쓴 값 꺼내기
  resultEl.textContent = getLabel(code);                   // 빈칸 14: 칸에 글자 넣기
});

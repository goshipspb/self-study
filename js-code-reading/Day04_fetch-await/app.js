// Day 4 미니 연습: 같은 폴더의 data.json을 fetch로 물어보고 답을 화면에 띄우기
// 빈칸(____)을 채우고 VS Code에서 Live Server로 열어 봐
// 🚨 index.html을 더블클릭(file://)으로 열면 크롬이 fetch를 막아!

// data.json 안에 들어 있는 모양 (서버가 돌려줄 답이라고 생각하기)
// { ok: true, status: "running", port: 3000 }

const resultEl = document.getElementById("result");

// ───── 1단계: 기다리는 함수 만들기 ─────
// 빈칸 1: 안에서 await를 쓰려면 function 앞에 붙여야 하는 말
async function checkBridge() {
  // 빈칸 2: 답(응답 봉투)이 올 때까지 기다리기
  const res = await fetch("data.json");
  // res 모양: Response { ok: true, status: 200, ... }  ← 아직 봉투만 받은 상태

  // 빈칸 3: 봉투를 열어서 안의 JSON을 꺼내기 (이것도 시간이 걸려서 또 기다려)
  const data = await res.json();
  // data 모양: { ok: true, status: "running", port: 3000 }

  // 빈칸 4: 꺼낸 값 중 status를 화면에 쓰기
  resultEl.textContent = "브릿지 상태: " + data.status + " (포트 " + data.port + ")";
  
}
// ───── 2단계: 버튼 연결 ─────
// 빈칸 5: 버튼을 누르면 checkBridge 함수 부르기
document.getElementById("btnCheck").addEventListener("click", checkBridge);

// ───── 3단계: await를 빼면? (확인 질문 직접 보기) ─────
document.getElementById("btnNoAwait").addEventListener("click", () => {
  const res = /* await */ fetch("data.json");     // await 없음!
  console.log(res);                    // F12 콘솔에 뭐가 찍히는지 봐
  resultEl.textContent = "콘솔(F12)을 열어서 찍힌 걸 확인해 봐";
});

// ───── 도전 (선택) ─────
// data.json의 "running"을 "stopped"로 바꾸고 저장 → 버튼 다시 눌러 보기

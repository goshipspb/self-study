// Day 5 미니 연습: fetch가 실패해도 멈추지 않고 "실패했어"를 화면에 알려 주기
// 빈칸(____)을 채우고 VS Code에서 Live Server로 열어 봐 (더블클릭으로 열면 fetch가 막혀!)
// 🐍 파이썬 연결: try/except ↔ try/catch, raise ↔ throw

const resultEl = document.getElementById("result");

// ───── 1단계: 실패를 받아 주는 함수 ─────
async function checkBridge(url) {
  // 빈칸 1: "여기 안에서 에러 나면 아래 catch로 보내 줘"라는 시작 말
  try {
    const res = await fetch(url);
    console.log(res);
    // res 모양 (주소가 틀리면): Response { ok: false, status: 404, ... }

    // 🚨 함정: fetch는 404여도 에러를 안 던져! 그래서 직접 확인해야 해
    if (!res.ok) {
      // 빈칸 2: 직접 에러를 만들어서 던지기 (파이썬 raise)
      throw new Error("서버 답이 이상해: " + res.status);
    }

    const data = await res.json();
    // data 모양: { ok: true, status: "running", port: 3000 }
    resultEl.textContent = "✅ 브릿지 상태: " + data.status;

  // 빈칸 3: 에러를 받아 주는 칸 이름 / 빈칸 4: 받은 에러를 담을 변수 이름 (아래 줄에서 쓰는 이름)
  } catch (err) {
    // err 모양: Error { message: "서버 답이 이상해: 404" }
    // 빈칸 5: 에러 안의 설명 글자 꺼내기
    resultEl.textContent = "❌ 실패: " + err.message;
  }

  console.log("함수 끝까지 왔어");  // 성공이든 실패든 이 줄이 찍히는지 봐
}

// ───── 2단계: 버튼 연결 ─────
document.getElementById("btnOk").addEventListener("click", () => checkBridge("data.json"));
document.getElementById("btnWrong").addEventListener("click", () => checkBridge("nodata.json"));

// ───── 3단계: try/catch가 없으면? (확인 질문 직접 보기) ─────
document.getElementById("btnNoCatch").addEventListener("click", async () => {
  resultEl.textContent = "확인 중...";
  const res = await fetch("nodata.json");
  if (!res.ok) throw new Error("서버 답이 이상해: " + res.status);
  resultEl.textContent = "이 줄까지 올까?";
  // F12 콘솔에 빨간 글자가 뜨는지, 화면 글자가 어디서 멈추는지 봐
});

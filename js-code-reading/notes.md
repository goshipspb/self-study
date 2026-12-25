# 내 크롬 확장 프로젝트 공부 3줄 기록

## Day 2 — DOM과 객체 사전 (2026-12-15)
- **무엇을:** JS에서 특정 단어가 입력되면 그에 맞는 단어가 나오도록 객체 사전(`STATUS_LABEL`)을 이용할 수 있다.
- **왜:** 객체 사전을 쓰면 if문 없이도 조건에 맞는 값을 출력할 수 있고, 눈에 보기도 좋고 수정도 간편하다.
- **직접 확인한 것:** abc를 넣으니 `STATUS_LABEL["abc"]`가 `undefined`라서 `|| code`가 abc를 그대로 보여줬다. 사전에 없는 값은 입력값이 그대로 나와서 잘못 입력한 걸 알 수 있다.

## Day 3 — 함수와 조건 (2026-12-17)
- **무엇을:** `if (!값) return;`으로 값이 없을 때 함수를 일찍 끝내고, 삼항 연산자 `조건 ? 참일 때 : 거짓일 때`로 결과를 골랐다.
- **왜:** 값이 없는데 아래 코드까지 내려가면 `undefined.status`에서 에러가 나니까, 미리 걸러서 안내 글자만 쓰고 return으로 끝낸다.
- **직접 확인한 것:** 빈칸 4를 비웠더니 `SyntaxError (Unexpected token ';')`가 떴고, `errMsg`를 넣어 고쳤다. `app.js:18:48`은 app.js 18번째 줄의 48번째 글자에서 에러가 났다는 뜻이다.

## Day 4 — fetch와 await (2026-12-18)
- **무엇을:** `await fetch`로 봉투(Response)를 받고, `await res.json()`으로 body를 읽어 객체로 바꿨다.
- **왜:** fetch는 답을 기다리지 않고 넘어가서 await가 필요하고, body는 흐르는 데이터라 한 번만 읽는다.
- **직접 확인한 것:** await를 빼고 찍었더니 콘솔에 `Promise {<pending>}`이 떴고, 펼치니 `[[PromiseState]]: "fulfilled"`, `[[PromiseResult]]: Response`가 들어 있었다.

## Day 5 — 실패 다루기 try/catch (2026-12-21)
- **무엇을:** try/catch로 fetch가 실패할 때를 받아 주고, `catch (err)`의 `err.message`로 에러 설명을 꺼냈다.
- **왜:** 예상할 수 있는 에러가 나도 프로그램이 멈추지 않게 하고, 실패 이유를 화면에 알려 줘서 고칠 수 있게 하려고.
- **직접 확인한 것:** `await fetch(url)`에 맞는 주소면 `res.status`가 200, 틀린 주소면 404였고 에러는 안 났다. 그래서 `if (!res.ok)`에서 `throw new Error`로 직접 에러를 만들어 catch로 넘겼다. try/catch가 없으면 `Uncaught Error`가 뜨고 화면은 "확인 중..."에서 멈췄다.

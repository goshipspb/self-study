# self-study

개발을 처음 배우는 비전공자의 개인 공부 기록입니다.
AI가 짠 코드를 읽고, 틀린 곳을 찾고, 고칠 수 있는 실력을 목표로 합니다.

## 지금 하는 공부

- **아침 30분**: 수업 내용으로 만든 빈칸 퀴즈 3문제
- **저녁과 주말 3시간**: 수업 복습, 기술 공부(작동 방식과 쓰는 이유), 입출금 내역장 만들기

코드는 먼저 결과를 예상하고, 실행하고, 일부러 고장 내 본 뒤 3줄로 기록합니다.

## 폴더와 파일

| 위치 | 내용 |
| --- | --- |
| [study-log.md](study-log.md) | 공부 계획, 퀴즈 결과, 매일 3줄 기록 |
| [CLAUDE.md](CLAUDE.md) | AI가 정답 대신 힌트를 주도록 정한 규칙 |
| [js-code-reading](js-code-reading) | 지난 연습: 실제 코드 읽기 (Day 2~5) |

수업 내용을 정리한 글은 [tistory-posts](https://github.com/goshipspb/tistory-posts)에 있습니다.

## 지난 연습: 실제 코드 읽기 (js-code-reading)

내 크롬 확장 프로젝트를 이해하려고, 거기 나오는 문법을 작은 예제로 줄여서 직접 빈칸을 채워 보는 연습입니다.
HTML과 JavaScript만 사용하며, 따로 설치할 라이브러리는 없습니다.

| Day | 폴더 | 배운 것 |
| --- | --- | --- |
| 2 | [Day02_dom-object-map](js-code-reading/Day02_dom-object-map) | DOM 요소 가져오기, 클릭 이벤트, 객체 사전으로 코드를 라벨로 바꾸기 |
| 3 | [Day03_function-condition](js-code-reading/Day03_function-condition) | 함수, 일찍 끝내기(`return`), 옵셔널 체이닝(`?.`), 삼항 연산자 |
| 4 | [Day04_fetch-await](js-code-reading/Day04_fetch-await) | `fetch`로 JSON 읽기, `async`/`await`, `await`를 뺐을 때의 차이 |
| 5 | [Day05_try-catch](js-code-reading/Day05_try-catch) | `try`/`catch`로 실패 받아 주기, `res.ok` 확인하고 `throw`로 에러 만들기 |

공부하며 남긴 3줄 기록은 [notes.md](js-code-reading/notes.md)에 있습니다.

### 실행 방법

- **Day 2, Day 3**: 폴더 안의 `index.html`을 브라우저로 엽니다.
- **Day 4, Day 5**: VS Code의 Live Server 확장으로 엽니다. 파일을 더블클릭해서 열면(`file://`) 브라우저가 `fetch`를 막습니다.

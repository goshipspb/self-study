
import './App.css'

function App() {
  const deposit = {
    'content' : '쿠팡급여',
    'amount' : 100000
  }
  return (
    <div>
      <h1>입금내역</h1>
      <p>내역 1건 | {deposit.content} | {deposit.amount}원</p>
    </div>
  )
}

export default App

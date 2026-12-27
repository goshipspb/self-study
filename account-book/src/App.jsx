
import './App.css'

function App() {

// const deposits = []
const deposits = [
  {'id' : 1, 'content' : '쿠팡급여', 'amount' : 100000},
  {'id' : 2,'content' : '편의점급여', 'amount' : 30000}
]
const today = '12월 27일'
  return (
    <div>
      <h1>입금내역</h1>
      {today}
      <br />
      {deposits.length === 0 && '내역이 0건입니다'}
      {deposits.map( (n)  => <p key={n.id} > {n.content} : {n.amount}원 </p> )} 
    </div>
  )
}

export default App

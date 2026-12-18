import { useState, useEffect, Fragment } from 'react'
import axios from 'axios'
import "./Dashboard.css"

const Dashboard = () => {
  const [taskCount, setTaskCount] = useState(0)
  const [noteCount, setNoteCount] = useState(0)
  const [habitCount, setHabitCount] = useState(0)
  const [expenseTotal, setExpenseTotal] = useState(0)
  const [goalCount, setGoalCount] = useState(0)
const [quote, setQuote] = useState("")

useEffect(() => {
  const fetchQuote = async () => {
  try {
    const response = await axios.get("https://dummyjson.com/quotes/random")
    setQuote(response.data.quote)
  } catch (error) {
    console.log(error)
  }
}
  fetchQuote()
}, [])


  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const tasksRes = await axios.get("http://localhost:3000/tasks")
        setTaskCount(tasksRes.data.filter((t) => !t.completed).length)

        const notesRes = await axios.get("http://localhost:3000/notes")
        setNoteCount(notesRes.data.length)

        const habitsRes = await axios.get("http://localhost:3000/habits")
        setHabitCount(habitsRes.data.length)

        const expensesRes = await axios.get("http://localhost:3000/expenses")
        setExpenseTotal(expensesRes.data.reduce((sum, e) => sum + e.amount, 0))

        const goalsRes = await axios.get("http://localhost:3000/goals")
        setGoalCount(goalsRes.data.length)
      } catch (error) {
        console.log(error)
      }
    }
    fetchSummary()
  }, [])

  return (
    <Fragment>
    <div className="thought-banner">{quote}</div>
    <div className="dashboard-grid">
      <div className="summary-card">
        <span className="summary-number">{taskCount}</span>
        <span className="summary-label">Pending Tasks</span>
      </div>
      <div className="summary-card">
        <span className="summary-number">{noteCount}</span>
        <span className="summary-label">Notes Saved</span>
      </div>
      <div className="summary-card">
        <span className="summary-number">{habitCount}</span>
        <span className="summary-label">Habits Tracked</span>
      </div>
      <div className="summary-card">
        <span className="summary-number">{expenseTotal}</span>
        <span className="summary-label">Total Spent</span>
      </div>
      <div className="summary-card">
        <span className="summary-number">{goalCount}</span>
        <span className="summary-label">Active Goals</span>
      </div>
    </div>
    </Fragment>

  )
}

export default Dashboard
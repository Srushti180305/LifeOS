import { Fragment, useState, useEffect } from 'react'
import axios from 'axios'

const Goals = () => {
  const [title, setTitle] = useState("")
  const [target, setTarget] = useState("")
  const [goals, setGoals] = useState([])

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const response = await axios.get("http://localhost:3000/goals")
        setGoals(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchGoals()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newGoal = { id: Date.now(), title, targetValue: Number(target), currentValue: 0 }
    try {
      const response = await axios.post("http://localhost:3000/goals", newGoal)
      setGoals([...goals, response.data])
      setTitle("")
      setTarget("")
    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/goals/${id}`)
      setGoals(goals.filter((g) => g.id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  const handleProgress = async (goal) => {
    try {
      const response = await axios.patch(`http://localhost:3000/goals/${goal.id}`, {
        currentValue: goal.currentValue + 1
      })
      setGoals(goals.map((g) => (g.id === goal.id ? response.data : g)))
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Fragment>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Goal title" />
        <input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Target value" type="number" />
        <button type="submit">Add Goal</button>
      </form>
      <ul className="item-list">
        {goals.map((goal) => (
          <li key={goal.id}>
            {goal.title} — {goal.currentValue}/{goal.targetValue}
            <button onClick={() => handleProgress(goal)} className="btn">+1 Progress</button>
            <button onClick={() => handleDelete(goal.id)} className="btn">Delete</button>
          </li>
        ))}
      </ul>
    </Fragment>
  )
}

export default Goals
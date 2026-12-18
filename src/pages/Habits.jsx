import { Fragment, useState, useEffect } from 'react'
import axios from 'axios'

const Habits = () => {
  const [habitText, setHabitText] = useState("")
  const [habits, setHabits] = useState([])

  useEffect(() => {
    const fetchHabits = async () => {
      try {
        const response = await axios.get("http://localhost:3000/habits")
        setHabits(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchHabits()
  }, [])

  const handleChange = (e) => setHabitText(e.target.value)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newHabit = { id: Date.now(), name: habitText, streak: 0 }
    try {
      const response = await axios.post("http://localhost:3000/habits", newHabit)
      setHabits([...habits, response.data])
      setHabitText("")
    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/habits/${id}`)
      setHabits(habits.filter((h) => h.id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  const handleIncrementStreak = async (habit) => {
    try {
      const response = await axios.patch(`http://localhost:3000/habits/${habit.id}`, {
        streak: habit.streak + 1
      })
      setHabits(habits.map((h) => (h.id === habit.id ? response.data : h)))
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Fragment>
      <form onSubmit={handleSubmit}>
        <input value={habitText} onChange={handleChange} placeholder="e.g. Drink water" />
        <button type="submit" className="btn">Add Habit</button>
      </form>
      <ul className="item-list">
        {habits.map((habit) => (
          <li key={habit.id}>
            {habit.name} — Streak: {habit.streak}
            <button onClick={() => handleIncrementStreak(habit)} className="btn">Mark done today</button>
            <button onClick={() => handleDelete(habit.id)} className="btn">Delete</button>
          </li>
        ))}
      </ul>
    </Fragment>
  )
}

export default Habits
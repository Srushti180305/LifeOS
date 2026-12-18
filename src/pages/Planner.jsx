import { Fragment, useState, useEffect } from 'react'
import axios from 'axios'

const Planner = () => {
  const [time, setTime] = useState("")
  const [activity, setActivity] = useState("")
  const [plans, setPlans] = useState([])

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axios.get("http://localhost:3000/planner")
        setPlans(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchPlans()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newPlan = { id: Date.now(), time, activity }
    try {
      const response = await axios.post("http://localhost:3000/planner", newPlan)
      setPlans([...plans, response.data])
      setTime("")
      setActivity("")
    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/planner/${id}`)
      setPlans(plans.filter((p) => p.id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Fragment>
      <form onSubmit={handleSubmit}>
        <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="Time e.g. 09:00" />
        <input value={activity} onChange={(e) => setActivity(e.target.value)} placeholder="Activity" />
        <button type="submit" className="btn">Add to Planner</button>
      </form>
      <ul className="item-list">
        {plans.map((plan) => (
          <li key={plan.id}>
            {plan.time} — {plan.activity}
            <button onClick={() => handleDelete(plan.id)} className="btn">Delete</button>
          </li>
        ))}
      </ul>
    </Fragment>
  )
}

export default Planner
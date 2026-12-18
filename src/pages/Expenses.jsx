import { Fragment, useState, useEffect } from 'react'
import axios from 'axios'

const Expenses = () => {
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [expenses, setExpenses] = useState([])

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await axios.get("http://localhost:3000/expenses")
        setExpenses(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchExpenses()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newExpense = { id: Date.now(), description, amount: Number(amount) }
    try {
      const response = await axios.post("http://localhost:3000/expenses", newExpense)
      setExpenses([...expenses, response.data])
      setDescription("")
      setAmount("")
    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/expenses/${id}`)
      setExpenses(expenses.filter((exp) => exp.id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  return (
    <Fragment>
      <form onSubmit={handleSubmit}>
        <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount" type="number" />
        <button type="submit" className="btn">Add Expense</button>
      </form>
      <p>Total: {total}</p>
      <ul className="item-list">
        {expenses.map((exp) => (
          <li key={exp.id}>
            {exp.description} — {exp.amount}
            <button onClick={() => handleDelete(exp.id)} className="btn">Delete</button>
          </li>
        ))}
      </ul>
    </Fragment>
  )
}

export default Expenses
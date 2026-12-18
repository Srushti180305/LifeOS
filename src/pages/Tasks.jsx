import { Fragment, useState, useEffect } from 'react'
import axios from 'axios'

const Tasks = () => {
  const [taskText, setTaskText] = useState("")
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get("http://localhost:3000/tasks")
        setTasks(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchTasks()
  }, [])

  const handleChange = (e) => {
    setTaskText(e.target.value)
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  }
  try {
    const response = await axios.post("http://localhost:3000/tasks", newTask)
    setTasks([...tasks, response.data])
    setTaskText("")
  } catch (error) {
    console.log(error)
  }
}

  const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:3000/tasks/${id}`)
    setTasks(tasks.filter((task) => task.id !== id))
  } catch (error) {
    console.log(error)
  }
}

  const handleToggle = async (id) => {
  const task = tasks.find((t) => t.id === id)
  try {
    const response = await axios.patch(`http://localhost:3000/tasks/${id}`, {
      completed: !task.completed
    })
    setTasks(
      tasks.map((t) => (t.id === id ? response.data : t))
    )
  } catch (error) {
    console.log(error)
  }
}

  return (
    <Fragment>
      <form action="" onSubmit={handleSubmit}>
        <input value={taskText} onChange={handleChange} placeholder='eg.Wash Cloths'/>
        <button type="submit" className="btn">Add Task</button>
      </form>
      <ul className="item-list">
        {tasks.map((task) => (
          <li key={task.id}>
  <span className="task-info">
    <input
      type="checkbox"
      checked={task.completed}
      onChange={() => handleToggle(task.id)}
    />
    <span>{task.text}</span>
    <span className="status">{task.completed ? " is Completed" : " is Not Completed"}</span>
  </span>
  <button onClick={() => handleDelete(task.id)} className="btn">Delete</button>
</li>
        ))}
      </ul>
    </Fragment>
  )
}

export default Tasks
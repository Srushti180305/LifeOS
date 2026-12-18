import { Fragment, useState, useEffect } from 'react'
import axios from 'axios'

const Notes = () => {
  const [noteText, setNoteText] = useState("")
  const [notes, setNotes] = useState([])
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axios.get("http://localhost:3000/notes")
        setNotes(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchNotes()
  }, [])

  const handleChange = (e) => {
    setNoteText(e.target.value)
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    if (editingId) {
      const response = await axios.patch(`http://localhost:3000/notes/${editingId}`, {
        text: noteText
      })
      setNotes(notes.map((note) => (note.id === editingId ? response.data : note)))
      setEditingId(null)
    } else {
      const newNote = { id: Date.now(), text: noteText }
      const response = await axios.post("http://localhost:3000/notes", newNote)
      setNotes([...notes, response.data])
    }
    setNoteText("")
  } catch (error) {
    console.log(error)
  }
}

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/notes/${id}`)
      setNotes(notes.filter((note) => note.id !== id))
    } catch (error) {
      console.log(error)
    }
  }
  const handleEditClick = (note) => {
  setEditingId(note.id)
  setNoteText(note.text)
}
  return (
    <Fragment>
      <form onSubmit={handleSubmit}>
        <input value={noteText} onChange={handleChange} placeholder='eg.project deatails' />
        <button type="submit" className="btn">{editingId ? "Save" : "Add Note"}</button>
      </form>
      <ul className="item-list">
        {notes.map((note) => (
          <li key={note.id}>
            {note.text}
            <button onClick={() => handleEditClick(note)} className="btn">Edit</button>
            <button onClick={() => handleDelete(note.id)} className="btn">Delete</button>
          </li>
        ))}
      </ul>
    </Fragment>
  )
}

export default Notes
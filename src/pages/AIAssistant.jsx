import { useState } from 'react'
import axios from 'axios'


const AIAssistant = () => {
  const [prompt, setPrompt] = useState("")
  const [aiResponse, setAiResponse] = useState("")

  const handleChange = (e) => {
    setPrompt(e.target.value)
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      }
    )
    const reply = response.data.candidates[0].content.parts[0].text
    setAiResponse(reply)
    setPrompt("")
  } catch (error) {
    console.log(error)
  }
}

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input value={prompt} onChange={handleChange} placeholder="Ask me anything..." />
        <button type="submit" className="btn">Ask AI</button>
      </form>
      <p>{aiResponse}</p>
    </div>
  )
}

export default AIAssistant
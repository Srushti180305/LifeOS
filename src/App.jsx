import './App.css'
import Sidebar from "./components/Sidebar"
import {Route, Routes} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Planner from './pages/Planner'
import Expenses from './pages/Expenses'
import Notes from './pages/Notes'
import Goals from './pages/Goals'
import AiAssistant from './pages/AIAssistant'
import Habits from './pages/Habits'
import { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'
const App = () => {
  const { isDarkMode } = useContext(ThemeContext)
  return (
    <div className={`app-layout ${isDarkMode ? "dark" : ""}`}>
      <Sidebar />
      <div className='main-content'>
      <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/habits" element={<Habits />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/aiassistant" element={<AiAssistant />} />
      </Routes>
      </div>
    </div>
  )
}

export default App
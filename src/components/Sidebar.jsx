import React from 'react'
import { NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import "./Sidebar.css"
const Sidebar = () => {
    const { isDarkMode, toggleTheme } = useContext(ThemeContext)
  return (
        <nav className="sidebar" >
            <h2>LifeOS-AI</h2>
            <button onClick={toggleTheme} className="theme-toggle">{isDarkMode ? "Dark Mode" : "Light Mode"}</button>
            <ul>
                <li><NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Dashboard</NavLink></li>
                <li><NavLink to="/tasks" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Tasks</NavLink></li>
                <li><NavLink to="/notes" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Notes</NavLink></li>
                <li><NavLink to="/habits" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Habit</NavLink></li>
                <li><NavLink to="/expenses" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Expenses</NavLink></li>
                <li><NavLink to="/goals" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Goals</NavLink></li>
                <li><NavLink to="/planner" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Planner</NavLink></li>
                <li><NavLink to="/aiassistant" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Ai-Assistant</NavLink></li>
            </ul>
        </nav>
  )
}

export default Sidebar
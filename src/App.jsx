import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useAppContext } from './contexts/AppContext'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import PageBuilder from './pages/PageBuilder'
import Templates from './pages/Templates'
import Analytics from './pages/Analytics'
import LoginForm from './components/LoginForm'

function App() {
  const { user } = useAppContext()

  if (!user) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <LoginForm />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/builder/:pageId?" element={<PageBuilder />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
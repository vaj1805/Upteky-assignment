import React, { useEffect, useState, useCallback } from 'react'
import FeedbackForm from './components/FeedbackForm'
import FeedbackTable from './components/FeedbackTable'
import Analytics from './components/Analytics'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

export default function App() {
  const [feedbacks, setFeedbacks] = useState([])
  const [stats, setStats] = useState({ total: 0, average: 0, positive: 0, negative: 0 })

  const fetchFeedbacks = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/feedback`)
      const data = await res.json()
      setFeedbacks(data)
    } catch (err) {
      console.error('Failed to fetch feedbacks', err)
    }
  }, [])

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/feedback/stats`)
      const data = await res.json()
      setStats(data)
    } catch (err) {
      console.error('Failed to fetch stats', err)
    }
  }, [])

  useEffect(() => {
    fetchFeedbacks()
    fetchStats()
  }, [fetchFeedbacks, fetchStats])

  const handleNewFeedback = async (payload) => {
    try {
      const res = await fetch(`${API_BASE}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.msg || 'Failed to submit')
      }
      await fetchFeedbacks()
      await fetchStats()
      return { ok: true }
    } catch (err) {
      console.error(err)
      return { ok: false, message: err.message }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="app-max mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">Feedback Management Dashboard</h1>
          <p className="text-slate-600 mt-1">Collect and analyze user feedback in real-time</p>
        </div>
      </header>
      <main className="app-max mx-auto p-6 lg:flex lg:gap-8">
        <section className="lg:w-96 lg:flex-shrink-0 mb-8 lg:mb-0">
          <FeedbackForm onSubmit={handleNewFeedback} />
          <Analytics stats={stats} />
        </section>
        <section className="flex-1">
          <FeedbackTable feedbacks={feedbacks} />
        </section>
      </main>
    </div>
  )
}

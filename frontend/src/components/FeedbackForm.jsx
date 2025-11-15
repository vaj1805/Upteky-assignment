import React, { useState } from 'react'

export default function FeedbackForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [rating, setRating] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!name || !email || !message || !rating) {
      setError('Please fill all fields')
      return
    }
    setLoading(true)
    const payload = { name, email, message, rating: Number(rating) }
    const result = await onSubmit(payload)
    setLoading(false)
    if (result.ok) {
      setName('')
      setEmail('')
      setMessage('')
      setRating('')
    } else {
      setError(result.message || 'Failed to submit')
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mb-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-1">Submit Feedback</h2>
      <p className="text-slate-500 text-sm mb-6">Share your thoughts with us</p>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
          <input 
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
          <input 
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
          <textarea 
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none" 
            rows="4"
            value={message} 
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what you think..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Rating</label>
          <select 
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white" 
            value={rating} 
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="">Select a rating</option>
            {[1,2,3,4,5].map((r) => (
              <option key={r} value={r}>{r === 1 ? '1 - Poor' : r === 2 ? '2 - Fair' : r === 3 ? '3 - Good' : r === 4 ? '4 - Very Good' : '5 - Excellent'}</option>
            ))}
          </select>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>}

        <button 
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 shadow-md hover:shadow-lg" 
          type="submit" 
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  )
}

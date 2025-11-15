import React from 'react'

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString()
  } catch { return iso }
}

export default function FeedbackTable({ feedbacks }) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-1">All Feedbacks</h2>
      <p className="text-slate-500 text-sm mb-6">Real-time feedback from your users</p>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-slate-200 bg-slate-50">
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Rating</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Message</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Created At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {feedbacks && feedbacks.length > 0 ? (
              feedbacks.map((f) => (
                <tr key={f._id} className="hover:bg-slate-50 transition duration-200">
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">{f.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{f.email}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      f.rating >= 4 ? 'bg-green-100 text-green-700' :
                      f.rating === 3 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {f.rating} ⭐
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700 max-w-xs truncate">{f.message}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{formatDate(f.createdAt)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center">
                  <p className="text-slate-500 text-sm">No feedback yet. Start by submitting your first feedback!</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

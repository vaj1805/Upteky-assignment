import React from 'react'

export default function Analytics({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4 mt-6">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200 shadow-sm hover:shadow-md transition">
        <h4 className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Total</h4>
        <p className="text-3xl font-bold text-blue-900 mt-2">{stats?.total ?? 0}</p>
      </div>
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200 shadow-sm hover:shadow-md transition">
        <h4 className="text-xs font-semibold text-purple-600 uppercase tracking-wider">Average</h4>
        <p className="text-3xl font-bold text-purple-900 mt-2">{stats?.average ?? 0}</p>
      </div>
      <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200 shadow-sm hover:shadow-md transition">
        <h4 className="text-xs font-semibold text-green-600 uppercase tracking-wider">Positive (4+)</h4>
        <p className="text-3xl font-bold text-green-900 mt-2">{stats?.positive ?? 0}</p>
      </div>
      <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg border border-red-200 shadow-sm hover:shadow-md transition">
        <h4 className="text-xs font-semibold text-red-600 uppercase tracking-wider">Negative (&lt;3)</h4>
        <p className="text-3xl font-bold text-red-900 mt-2">{stats?.negative ?? 0}</p>
      </div>
    </div>
  )
}

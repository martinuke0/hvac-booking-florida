'use client'

import { useEffect, useState } from 'react'

export default function Providers() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    const res = await fetch('/api/bookings')
    const data = await res.json()
    setBookings(data)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const claim = async (id) => {
    await fetch('/api/bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'claimed', claimedBy: 'Local Tech' })
    })
    load()
  }

  if (loading) return <p>Loading open jobs...</p>

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Provider Dashboard</h2>
      <p className="mb-4">Open HVAC requests in high-demand Florida areas. Claim jobs and call the customer.</p>
      {bookings.length === 0 ? (
        <p>No open requests right now.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="bg-white p-4 rounded shadow">
              <p><strong>{b.name}</strong> - {b.phone}</p>
              <p>ZIP: {b.zip} | Issue: {b.issue} | Urgency: {b.urgency}</p>
              <p>Status: <span className="font-medium">{b.status}</span></p>
              {b.status === 'open' && (
                <button
                  onClick={() => claim(b.id)}
                  className="mt-2 bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                >
                  Claim Job
                </button>
              )}
              {b.claimedBy && <p className="text-sm text-gray-600">Claimed by: {b.claimedBy}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

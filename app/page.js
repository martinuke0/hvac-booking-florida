'use client'

import { useState } from 'react'

export default function Home() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    zip: '33301', // Fort Lauderdale default
    issue: 'AC not cooling',
    urgency: 'same-day'
  })
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (res.ok) {
      setMessage(`Request submitted! ID: ${data.id}. A local tech will contact you soon.`)
      setForm({ name: '', phone: '', zip: '33301', issue: 'AC not cooling', urgency: 'same-day' })
    } else {
      setMessage('Error: ' + data.error)
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Need AC Repair in Florida?</h2>
      <p className="mb-6 text-lg">
        High demand, low supply for HVAC techs in Fort Lauderdale, Miami, Tampa and similar markets. 
        Get matched with available local providers quickly.
      </p>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div>
          <label className="block font-medium">Name</label>
          <input
            required
            className="w-full border p-2 rounded"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block font-medium">Phone</label>
          <input
            required
            type="tel"
            className="w-full border p-2 rounded"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        <div>
          <label className="block font-medium">ZIP Code (FL focus)</label>
          <input
            required
            className="w-full border p-2 rounded"
            value={form.zip}
            onChange={(e) => setForm({ ...form, zip: e.target.value })}
          />
        </div>
        <div>
          <label className="block font-medium">Issue</label>
          <select
            className="w-full border p-2 rounded"
            value={form.issue}
            onChange={(e) => setForm({ ...form, issue: e.target.value })}
          >
            <option>AC not cooling</option>
            <option>No power / unit dead</option>
            <option>Strange noises</option>
            <option>Maintenance / tune-up</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block font-medium">Urgency</label>
          <select
            className="w-full border p-2 rounded"
            value={form.urgency}
            onChange={(e) => setForm({ ...form, urgency: e.target.value })}
          >
            <option value="same-day">Same day (premium)</option>
            <option value="next-day">Next day</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Submit Request
        </button>
      </form>
      {message && <p className="mt-4 p-3 bg-green-100 text-green-800 rounded">{message}</p>}
    </div>
  )
}

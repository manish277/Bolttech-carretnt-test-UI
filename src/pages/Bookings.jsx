import { useEffect, useRef, useState } from 'react'
import { api } from '../api/client'

export default function Bookings() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchedRef = useRef(false)
  useEffect(() => {
    if (fetchedRef.current) return
    fetchedRef.current = true
    ;(async () => {
      try {
        const res = await api.getBookings()
        setRows(res.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  if (loading) return <div className="text-slate-500">Loading...</div>
  if (error) return <div className="rounded-md border border-red-200 bg-red-50 text-red-700 px-4 py-2">{error}</div>
  if (rows.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6 text-center">
        <p className="text-slate-600">No bookings yet.</p>
        <p className="text-slate-500 text-sm mt-1">Search for cars and create a booking from the Search page.</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
      <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
        <h2 className="text-sm font-medium text-slate-700">Bookings</h2>
        <span className="text-xs text-slate-500">{rows.length} total</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead>
            <tr className="bg-indigo-50 text-indigo-700">
              <th className="px-3 py-2 text-left font-medium">Booking ID</th>
              <th className="px-3 py-2 text-left font-medium">User</th>
              <th className="px-3 py-2 text-left font-medium">Car</th>
              <th className="px-3 py-2 text-left font-medium">From</th>
              <th className="px-3 py-2 text-left font-medium">To</th>
              <th className="px-3 py-2 text-left font-medium">License Expiry</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((b, idx) => (
              <tr key={b.id} className={`hover:bg-slate-50 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className="inline-flex items-center rounded-full bg-slate-100 text-slate-700 px-2 py-0.5 text-xs">{b.id}</span>
                </td>
                <td className="px-3 py-2">{b.userId}</td>
                <td className="px-3 py-2">
                  <div className="text-slate-800">{b.carBrand} {b.carModel}</div>
                  <div className="text-xs text-slate-500">ID: {b.carId}</div>
                </td>
                <td className="px-3 py-2">{b.from}</td>
                <td className="px-3 py-2">{b.to}</td>
                <td className="px-3 py-2">
                  <span className="inline-flex items-center rounded bg-emerald-50 text-emerald-700 px-2 py-0.5 text-xs border border-emerald-100">{b.licenseExpiry}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}



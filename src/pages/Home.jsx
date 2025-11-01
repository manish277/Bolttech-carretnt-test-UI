import { useState } from 'react'
import { api } from '../api/client'

export default function Home() {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const todayStr = new Date().toISOString().slice(0, 10)
  const [bookingCarId, setBookingCarId] = useState(null)
  const [bookingUserId, setBookingUserId] = useState('')
  const [bookingLicenseExpiry, setBookingLicenseExpiry] = useState('')
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingError, setBookingError] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!from || !to) {
      setError('Please select both dates.')
      return
    }
    if (from < todayStr) {
      setError('Start date cannot be in the past.')
      return
    }
    if (to <= from) {
      setError('End date must be after start date.')
      return
    }
    setLoading(true)
    try {
      const res = await api.getCars({ from, to })
      setCars(res.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const startBooking = (carId) => {
    setBookingError('')
    setBookingSuccess('')
    if (!from || !to) {
      setError('Please select dates first.')
      return
    }
    setBookingCarId(carId)
  }

  const submitBooking = async (e) => {
    e.preventDefault()
    setBookingError('')
    setBookingSuccess('')
    if (!bookingUserId || !bookingLicenseExpiry) {
      setBookingError('Please fill User ID and License Expiry.')
      return
    }
    const confirmed = window.confirm(`Create booking?\n\nCar ID: ${bookingCarId}\nUser ID: ${bookingUserId}\nFrom: ${from}\nTo: ${to}\nLicense Expiry: ${bookingLicenseExpiry}`)
    if (!confirmed) return
    setBookingLoading(true)
    try {
      const payload = {
        userId: Number(bookingUserId),
        carId: bookingCarId,
        from,
        to,
        licenseExpiry: bookingLicenseExpiry,
      }
      const res = await api.createBooking(payload)
      setBookingSuccess(res?.message || `Booking ${res.data.id} created.`)
      setBookingUserId('')
      setBookingLicenseExpiry('')
      setBookingCarId(null)
    } catch (err) {
      setBookingError(err.message)
    } finally {
      setBookingLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-slate-600 mb-1">From</label>
          <input type="date" min={todayStr} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" value={from} onChange={(e) => setFrom(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-slate-600 mb-1">To</label>
          <input type="date" min={from || todayStr} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" value={to} onChange={(e) => setTo(e.target.value)} />
        </div>
        <div className="flex items-end">
          <button className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md w-full sm:w-auto transition-colors cursor-pointer">Search</button>
        </div>
      </form>

      {error && <div className="rounded-md border border-red-200 bg-red-50 text-red-700 px-4 py-2">{error}</div>}

      {loading ? (
        <div className="text-slate-500">Loading...</div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cars.map((car) => (
            <li key={car.id} className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-800">{car.brand} {car.model}</div>
                  <div className="text-sm text-slate-500">In stock: {car.availableStock}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-emerald-600">${car.totalPrice.toFixed(2)}</div>
                  <div className="text-xs text-slate-500">${car.avgPerDay.toFixed(2)} / day</div>
                </div>
              </div>
              <div className="mt-3 flex justify-end">
                <button onClick={() => startBooking(car.id)} className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-sm cursor-pointer">
                  Book
                </button>
              </div>
              {bookingCarId === car.id && (
                <form onSubmit={submitBooking} className="mt-3 border-t border-slate-200 pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">User ID</label>
                    <input type="number" className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" value={bookingUserId} onChange={(e) => setBookingUserId(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">License Expiry</label>
                    <input type="date" min={to || undefined} className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" value={bookingLicenseExpiry} onChange={(e) => setBookingLicenseExpiry(e.target.value)} />
                  </div>
                  <div className="flex items-end">
                    <button disabled={bookingLoading} className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md disabled:opacity-50 w-full sm:w-auto cursor-pointer">
                      {bookingLoading ? 'Booking…' : 'Confirm Booking'}
                    </button>
                  </div>
                  {(bookingError || bookingSuccess) && (
                    <div className="sm:col-span-3 -mt-1">
                      {bookingError && <div className="rounded-md border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">{bookingError}</div>}
                      {bookingSuccess && <div className="rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700 px-3 py-2 text-sm">{bookingSuccess}</div>}
                    </div>
                  )}
                </form>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}



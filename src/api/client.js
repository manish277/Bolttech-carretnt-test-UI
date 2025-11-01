import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const client = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

function handleError(error) {
  const message = error?.response?.data?.error || error?.message || 'Request failed'
  throw new Error(message)
}

export const api = {
  health: async () => {
    try {
      const { data } = await client.get('/')
      return data
    } catch (err) {
      handleError(err)
    }
  },
  getCars: async ({ from, to }) => {
    try {
      const { data } = await client.get('/api/cars', { params: { from, to } })
      return data
    } catch (err) {
      handleError(err)
    }
  },
  getBookings: async () => {
    try {
      const { data } = await client.get('/api/bookings')
      return data
    } catch (err) {
      handleError(err)
    }
  },
  createBooking: async (payload) => {
    try {
      const { data } = await client.post('/api/bookings', payload)
      return data
    } catch (err) {
      handleError(err)
    }
  },
}



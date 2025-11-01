import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Bookings from './pages/Bookings'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <header className="border-b bg-white/80 backdrop-blur">
          <nav className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-2">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `px-3 py-1.5 rounded-md transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'}`}
            >
              Search
            </NavLink>
            <NavLink
              to="/bookings"
              className={({ isActive }) => `px-3 py-1.5 rounded-md transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'}`}
            >
              Bookings
            </NavLink>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bookings" element={<Bookings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App

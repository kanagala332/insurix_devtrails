import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Simulation from './pages/Simulation'
import Payout from './pages/Payout'

function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen gradient-bg">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/payout" element={<Payout />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App

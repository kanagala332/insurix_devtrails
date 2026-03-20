import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const riskConfig = {
  HIGH: { color: '#EF4444', bg: '#FEF2F2', label: 'HIGH' },
  MEDIUM: { color: '#F59E0B', bg: '#FFFBEB', label: 'MEDIUM' },
  LOW: { color: '#22C55E', bg: '#F0FDF4', label: 'LOW' },
}

function StatusCard({ icon, label, value, color, delay = 0 }) {
  return (
    <motion.div
      className="glass-card-solid p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-secondary font-medium">{label}</p>
          <p className="text-2xl font-bold mt-1" style={color ? { color } : {}}>
            {value}
          </p>
        </div>
        <div className="text-2xl">{icon}</div>
      </div>
    </motion.div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = location.state || { name: 'Ramesh', location: 'Mumbai', deliveryType: 'food' }

  const risk = riskConfig.HIGH
  const weatherRisk = 82
  const weeklyPremium = 50

  const pageVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  }

  return (
    <motion.div
      className="min-h-screen p-6 max-w-lg mx-auto"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-6 pt-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <div>
          <p className="text-sm text-text-secondary">Good morning 👋</p>
          <h1 className="text-2xl font-bold text-text">
            Welcome back, {user.name || 'Ramesh'}
          </h1>
        </div>
        <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-lg">👤</span>
        </div>
      </motion.div>

      {/* Coverage Status Banner */}
      <motion.div
        className="glass-card p-5 mb-6 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25 }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background: 'linear-gradient(135deg, #4F46E5 0%, #22C55E 100%)',
          }}
        />
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center">
            <span className="text-2xl">🛡️</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-text text-lg">Coverage Active</h3>
            <p className="text-sm text-text-secondary">
              Your income is protected against disruptions
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-accent pulse-dot"></span>
            <span className="text-xs font-semibold text-accent">LIVE</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatusCard
          icon="🧠"
          label="AI Risk Level"
          value={risk.label}
          color={risk.color}
          delay={0.3}
        />
        <StatusCard
          icon="💸"
          label="Weekly Premium"
          value={`₹${weeklyPremium}`}
          delay={0.4}
        />
        <StatusCard
          icon="🌧️"
          label="Weather Risk"
          value={`${weatherRisk}%`}
          color={weatherRisk > 70 ? '#EF4444' : weatherRisk > 40 ? '#F59E0B' : '#22C55E'}
          delay={0.5}
        />
        <StatusCard
          icon="📍"
          label="Location"
          value={user.location || 'Mumbai'}
          delay={0.6}
        />
      </div>

      {/* Weekly Analytics Mini Chart */}
      <motion.div
        className="glass-card-solid p-5 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-text">Weekly Earnings Trend</h3>
          <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">
            +12% Protected
          </span>
        </div>
        <div className="flex items-end gap-2 h-20">
          {[65, 45, 80, 30, 70, 55, 90].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t-md"
              style={{
                background:
                  i === 3
                    ? 'linear-gradient(to top, #FCA5A5, #EF4444)'
                    : 'linear-gradient(to top, #C7D2FE, #4F46E5)',
              }}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.7 + i * 0.05, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
            <span key={d} className="flex-1 text-center text-[10px] text-text-secondary">
              {d}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Simulate Button */}
      <motion.button
        className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate('/simulation')}
        id="simulate-disruption-btn"
      >
        <span>🚨</span>
        Simulate Disruption
      </motion.button>

      {/* Footer Branding */}
      <motion.p
        className="text-center text-xs text-text-secondary mt-6 pb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        Protected by <span className="font-semibold gradient-text">Insurix</span> · AI-Powered Insurance
      </motion.p>
    </motion.div>
  )
}

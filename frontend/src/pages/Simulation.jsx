import { useState, useEffect, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const steps = [
  {
    icon: '🌧️',
    title: 'Heavy Rain Detected',
    sub: 'AI monitoring triggered weather alert in your zone',
    color: '#4F46E5',
    bg: '#EEF2FF',
  },
  {
    icon: '⚙️',
    title: 'Claim Initiated',
    sub: 'Parametric trigger verified — automatic claim processing',
    color: '#F59E0B',
    bg: '#FFFBEB',
  },
  {
    icon: '💸',
    title: '₹300 Credited Instantly',
    sub: 'Income protection payout sent to your account',
    color: '#22C55E',
    bg: '#F0FDF4',
  },
]

function RainEffect() {
  const drops = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 0.6 + Math.random() * 0.6,
        height: 14 + Math.random() * 14,
      })),
    []
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="rain-drop"
          style={{
            left: `${drop.left}%`,
            height: `${drop.height}px`,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${drop.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function Simulation() {
  const navigate = useNavigate()
  const [started, setStarted] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  const [showRain, setShowRain] = useState(false)
  const [complete, setComplete] = useState(false)

  const runSimulation = useCallback(() => {
    setStarted(true)
    setShowRain(true)

    setTimeout(() => setCurrentStep(0), 800)
    setTimeout(() => setCurrentStep(1), 2400)
    setTimeout(() => setCurrentStep(2), 4000)
    setTimeout(() => {
      setComplete(true)
      setShowRain(false)
    }, 5500)
  }, [])

  useEffect(() => {
    if (complete) {
      const timer = setTimeout(() => navigate('/payout'), 2000)
      return () => clearTimeout(timer)
    }
  }, [complete, navigate])

  const pageVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  }

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center p-6 relative"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      {showRain && <RainEffect />}

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-2xl font-bold text-text">
            {started ? 'Disruption Simulation' : 'Ready to Simulate?'}
          </h1>
          <p className="text-text-secondary mt-1 text-sm">
            {started
              ? 'Watch AI detect and respond in real-time'
              : 'See how Insurix protects your income automatically'}
          </p>
        </motion.div>

        {!started ? (
          /* Pre-simulation state */
          <motion.div
            className="glass-card-solid p-8 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="text-6xl mb-6"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            >
              🌧️
            </motion.div>
            <h2 className="text-xl font-bold text-text mb-2">Heavy Rain Scenario</h2>
            <p className="text-text-secondary text-sm mb-8">
              Simulates extreme weather event in your delivery zone.
              <br />
              AI will detect income loss risk and trigger automatic payout.
            </p>
            <motion.button
              className="btn-primary w-full text-lg py-4"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={runSimulation}
              id="simulate-btn"
            >
              🚨 Simulate Disruption
            </motion.button>
          </motion.div>
        ) : (
          /* Simulation in progress */
          <div className="space-y-4">
            <AnimatePresence>
              {steps.map(
                (step, i) =>
                  i <= currentStep && (
                    <motion.div
                      key={step.title}
                      className="glass-card-solid p-5 flex items-center gap-4"
                      initial={{ opacity: 0, x: -30, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{
                        duration: 0.6,
                        ease: [0.4, 0, 0.2, 1],
                      }}
                    >
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                        style={{ background: step.bg }}
                      >
                        {step.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-text">{step.title}</h3>
                        <p className="text-xs text-text-secondary mt-0.5">{step.sub}</p>
                      </div>
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
                      >
                        <svg
                          className="w-6 h-6"
                          fill={step.color}
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </motion.div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>

            {/* Processing indicator */}
            {!complete && currentStep < 2 && (
              <motion.div
                className="flex items-center justify-center gap-2 py-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.div
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                />
                <motion.div
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
                />
                <motion.div
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
                />
              </motion.div>
            )}

            {/* Complete state */}
            {complete && (
              <motion.div
                className="text-center mt-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-sm font-semibold text-accent">
                  ✅ Claim complete — redirecting to payout...
                </p>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

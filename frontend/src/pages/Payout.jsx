import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Payout() {
  const navigate = useNavigate()

  const pageVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  }

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-6"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="w-full max-w-md">
        {/* Success Animation */}
        <motion.div
          className="glass-card-solid p-10 text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Checkmark Circle */}
          <motion.div
            className="mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6"
            style={{ background: 'linear-gradient(135deg, #22C55E, #4ADE80)' }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
          >
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <motion.path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }}
              />
            </svg>
          </motion.div>

          {/* Amount */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h1 className="text-3xl font-bold text-text mb-1">Payment Successful</h1>
            <p className="text-text-secondary text-sm">Instant payout processed</p>
          </motion.div>

          {/* Amount Card */}
          <motion.div
            className="my-8 py-6 px-4 rounded-2xl"
            style={{ background: 'linear-gradient(135deg, #F0FDF4, #ECFDF5)' }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.85 }}
          >
            <p className="text-sm text-text-secondary mb-1">Amount Credited</p>
            <p className="text-5xl font-extrabold text-accent">₹300</p>
            <p className="text-sm text-text-secondary mt-2">credited to your account</p>
          </motion.div>

          {/* Transaction Details */}
          <motion.div
            className="space-y-3 text-left bg-background rounded-xl p-4 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Claim Type</span>
              <span className="font-medium text-text">Weather Disruption</span>
            </div>
            <div className="border-t border-gray-100" />
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Trigger</span>
              <span className="font-medium text-text">Heavy Rainfall</span>
            </div>
            <div className="border-t border-gray-100" />
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Processing Time</span>
              <span className="font-medium text-accent">Instant ⚡</span>
            </div>
            <div className="border-t border-gray-100" />
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Status</span>
              <span className="font-medium text-accent">Completed ✓</span>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <button
              className="btn-primary w-full"
              onClick={() => navigate('/dashboard')}
              id="back-to-dashboard-btn"
            >
              Back to Dashboard
            </button>
            <button
              className="w-full py-3 rounded-xl border-2 border-gray-200 font-semibold text-text-secondary hover:bg-gray-50 transition-all cursor-pointer"
              onClick={() => navigate('/')}
              id="start-over-btn"
            >
              Start Over
            </button>
          </motion.div>

          {/* Branding */}
          <motion.p
            className="text-xs text-text-secondary mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            Protected by <span className="font-semibold gradient-text">Insurix</span>
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  )
}

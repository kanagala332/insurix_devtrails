import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const deliveryTypes = [
  { id: 'food', label: 'Food Delivery', icon: '🍔', sub: 'Zomato / Swiggy' },
  { id: 'ecommerce', label: 'E-Commerce', icon: '📦', sub: 'Amazon / Flipkart' },
  { id: 'grocery', label: 'Grocery / Q-Commerce', icon: '🥬', sub: 'Zepto / Blinkit' },
]

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Jaipur']

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ name: '', location: '', deliveryType: '', builtWith: '' })

  const handleSubmit = () => {
    if (form.name && form.location && form.deliveryType) {
      navigate('/dashboard', { state: form })
    }
  }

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
        {/* Logo & Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <span className="text-3xl">🛡️</span>
          </div>
          <h1 className="text-3xl font-bold text-text">
            Welcome to <span className="gradient-text">Insurix</span>
          </h1>
          <p className="text-text-secondary mt-2 text-base">
            AI-Powered Income Protection for the Gig Economy
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="flex gap-2 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-1.5 flex-1 rounded-full transition-all duration-500"
              style={{
                background: i <= step
                  ? 'linear-gradient(90deg, #4F46E5, #6366F1)'
                  : '#E5E7EB',
              }}
            />
          ))}
        </motion.div>

        {/* Step Content */}
        <motion.div
          className="glass-card-solid p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35 }}
        >
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <label className="block text-sm font-semibold text-text mb-2">
                What's your name?
              </label>
              <input
                type="text"
                className="input-field mb-6"
                placeholder="e.g. Ramesh Kumar"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                autoFocus
                id="onboarding-name"
              />
              <button
                className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!form.name.trim()}
                onClick={() => setStep(1)}
                id="onboarding-next-1"
              >
                Continue
              </button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <label className="block text-sm font-semibold text-text mb-2">
                Select your city
              </label>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {cities.map((city) => (
                  <button
                    key={city}
                    className={`p-3 rounded-xl border-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
                      form.location === city
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-gray-200 hover:border-primary/30 text-text-secondary'
                    }`}
                    onClick={() => setForm({ ...form, location: city })}
                    id={`onboarding-city-${city.toLowerCase()}`}
                  >
                    📍 {city}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  className="flex-1 py-3 rounded-xl border-2 border-gray-200 font-semibold text-text-secondary hover:bg-gray-50 transition-all cursor-pointer"
                  onClick={() => setStep(0)}
                >
                  Back
                </button>
                <button
                  className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
                  disabled={!form.location}
                  onClick={() => setStep(2)}
                  id="onboarding-next-2"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <label className="block text-sm font-semibold text-text mb-2">
                Delivery type
              </label>
              <div className="space-y-3 mb-6">
                {deliveryTypes.map((type) => (
                  <button
                    key={type.id}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left cursor-pointer ${
                      form.deliveryType === type.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-primary/30'
                    }`}
                    onClick={() => setForm({ ...form, deliveryType: type.id })}
                    id={`onboarding-type-${type.id}`}
                  >
                    <span className="text-2xl">{type.icon}</span>
                    <div>
                      <div className="font-semibold text-text">{type.label}</div>
                      <div className="text-xs text-text-secondary">{type.sub}</div>
                    </div>
                    {form.deliveryType === type.id && (
                      <motion.div
                        className="ml-auto text-primary"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  className="flex-1 py-3 rounded-xl border-2 border-gray-200 font-semibold text-text-secondary hover:bg-gray-50 transition-all cursor-pointer"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
                  disabled={!form.deliveryType}
                  onClick={() => setStep(3)}
                  id="onboarding-next-3"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <label className="block text-sm font-semibold text-text mb-2">
                Built With
              </label>
              <input
                type="text"
                className="input-field mb-2"
                placeholder="e.g. Next.js, TensorFlow, Tailwind CSS, AWS Lambda"
                value={form.builtWith}
                onChange={(e) => setForm({ ...form, builtWith: e.target.value })}
                autoFocus
                id="onboarding-built-with"
              />
              <p className="text-xs text-text-secondary mb-6">
                Separate technologies with commas.
              </p>
              <div className="flex gap-3">
                <button
                  className="flex-1 py-3 rounded-xl border-2 border-gray-200 font-semibold text-text-secondary hover:bg-gray-50 transition-all cursor-pointer"
                  onClick={() => setStep(2)}
                >
                  Back
                </button>
                <button
                  className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
                  disabled={!form.deliveryType}
                  onClick={handleSubmit}
                  id="onboarding-submit"
                >
                  Get Protected →
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Footer */}
        <motion.p
          className="text-center text-xs text-text-secondary mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          By continuing, you agree to Insurix's Terms of Service
        </motion.p>
      </div>
    </motion.div>
  )
}

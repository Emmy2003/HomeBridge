import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, ArrowLeft, Phone } from 'lucide-react'
import useAuthStore from '../../store/authStore'

export default function LoginForm({ onSwitch, onOTPSwitch }) {
  const [mode, setMode] = useState('password')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const { login, isLoading, error, clearError, role } = useAuthStore()

  const validate = () => {
    const newErrors = {}
    if (mode === 'password') {
      if (!email.trim()) newErrors.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email'
      if (!password.trim()) newErrors.password = 'Password is required'
    } else {
      if (!phone.trim()) newErrors.phone = 'Phone number is required'
      else if (phone.length < 10) newErrors.phone = 'Invalid phone number'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    if (!validate()) return
    if (mode === 'password') {
      const result = await login({ email, password, name: email.split('@')[0] })
      if (result.success) onOTPSwitch && onOTPSwitch()
    } else {
      onOTPSwitch && onOTPSwitch(phone)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full">
      <button onClick={() => window.history.back()} className="flex items-center gap-2 text-brand-accent hover:text-brand-brown mb-6 transition-colors">
        <ArrowLeft size={18} /><span className="text-sm font-medium">Back</span>
      </button>
      <h2 className="text-2xl font-bold text-brand-dark mb-1">{role === 'landlord' ? 'Landlord Login' : 'Tenant Login'}</h2>
      <p className="text-brand-accent mb-6">Welcome back! Sign in to continue.</p>
      <div className="flex bg-white/60 rounded-xl p-1 mb-6">
        <button onClick={() => { setMode('password'); clearError(); setErrors({}) }}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'password' ? 'bg-brand-brown text-white' : 'text-brand-accent hover:text-brand-brown'}`}>Password</button>
        <button onClick={() => { setMode('otp'); clearError(); setErrors({}) }}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'otp' ? 'bg-brand-brown text-white' : 'text-brand-accent hover:text-brand-brown'}`}>OTP Login</button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <AnimatePresence mode="wait">
          {mode === 'password' ? (
            <motion.div key="password-mode" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-dark mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
                  <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(p => ({ ...p, email: null })) }}
                    placeholder="you@example.com" className={`input-field pl-12 ${errors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`} />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-dark mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors(p => ({ ...p, password: null })) }}
                    placeholder="Enter your password" className={`input-field pl-12 pr-12 ${errors.password ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-accent hover:text-brand-brown">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>
            </motion.div>
          ) : (
            <motion.div key="otp-mode" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <label className="block text-sm font-medium text-brand-dark mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
                <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value.replace(/\D/g, '')); if (errors.phone) setErrors(p => ({ ...p, phone: null })) }}
                  placeholder="0801 234 5678" maxLength={11} className={`input-field pl-12 ${errors.phone ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`} />
              </div>
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              <p className="text-xs text-brand-accent mt-2">We will send a one-time password to this number.</p>
            </motion.div>
          )}
        </AnimatePresence>
        {error && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-red-500 text-sm bg-red-50 p-3 rounded-xl">{error}</motion.p>}
        <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2">
          {isLoading ? <div className="w-5 h-5 border-2 border-brand-cream/30 border-t-brand-cream rounded-full animate-spin" /> : (mode === 'password' ? 'Sign In' : 'Send OTP')}
        </button>
      </form>
      <div className="mt-6 text-center">
        <p className="text-brand-accent text-sm">Don't have an account? <button onClick={onSwitch} className="text-brand-brown font-semibold hover:underline">Sign Up</button></p>
      </div>
    </motion.div>
  )
}

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShieldCheck } from 'lucide-react'
import useAuthStore from '../../store/authStore'
import { useNavigate } from 'react-router-dom'

export default function OTPModal({ phone, onClose, onVerified }) {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [timer, setTimer] = useState(60)
  const inputRefs = useRef([])
  const navigate = useNavigate()
  const { verifyOTP, isLoading, error, clearError } = useAuthStore()

  useEffect(() => {
    if (timer > 0) { const interval = setInterval(() => setTimer(t => t - 1), 1000); return () => clearInterval(interval) }
  }, [timer])

  useEffect(() => { inputRefs.current[0]?.focus() }, [])

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return
    clearError()
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    if (value && index < 5) inputRefs.current[index + 1]?.focus()
    if (index === 5 && value) {
      const code = [...newOtp.slice(0, 5), value.slice(-1)].join('')
      if (code.length === 6) handleVerify(code)
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus()
  }

  const handleVerify = async (code) => {
    const result = await verifyOTP(code || otp.join(''))
    if (result.success) { onVerified && onVerified(); navigate('/welcome') }
  }

  const handleResend = () => { setTimer(60); setOtp(['', '', '', '', '', '']); inputRefs.current[0]?.focus() }

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
        <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand-brown/10 flex items-center justify-center mb-3"><ShieldCheck className="text-brand-brown" size={24} /></div>
              <h3 className="text-xl font-bold text-brand-dark">Enter OTP</h3>
              <p className="text-brand-accent text-sm mt-1">{phone ? `Code sent to ${phone}` : 'Enter the 6-digit code sent to you'}</p>
            </div>
            <button onClick={onClose} className="text-brand-accent hover:text-brand-brown transition-colors"><X size={20} /></button>
          </div>
          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, index) => (
              <input key={index} ref={(el) => (inputRefs.current[index] = el)} type="text" inputMode="numeric" maxLength={1} value={digit}
                onChange={(e) => handleChange(index, e.target.value)} onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 text-center text-xl font-bold rounded-xl border-2 border-brand-light bg-brand-cream/50 text-brand-dark focus:border-brand-brown focus:ring-2 focus:ring-brand-brown/20 transition-all outline-none" />
            ))}
          </div>
          {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm text-center mb-4 bg-red-50 p-2 rounded-lg">{error}</motion.p>}
          <button onClick={() => handleVerify()} disabled={isLoading || otp.some(d => !d)} className="btn-primary w-full flex items-center justify-center gap-2">
            {isLoading ? <div className="w-5 h-5 border-2 border-brand-cream/30 border-t-brand-cream rounded-full animate-spin" /> : 'Verify'}
          </button>
          <div className="mt-4 text-center">
            {timer > 0 ? <p className="text-brand-accent text-sm">Resend code in {timer}s</p> : <button onClick={handleResend} className="text-brand-brown font-semibold text-sm hover:underline">Resend Code</button>}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Home, ArrowRight } from 'lucide-react'
import useAuthStore from '../../store/authStore'
import { useNavigate } from 'react-router-dom'

export default function WelcomeScreen() {
  const { user, role } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (role === 'landlord') navigate('/dashboard/landlord')
      else navigate('/browse')
    }, 3500)
    return () => clearTimeout(timer)
  }, [navigate, role])

  const firstName = user?.name?.split(' ')[0] || 'there'

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 rounded-2xl bg-brand-brown text-brand-cream flex items-center justify-center mx-auto mb-6">
          <Home size={36} />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="text-3xl font-bold text-brand-dark mb-2">Hello, welcome {firstName}! 👋</motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="text-brand-accent text-lg mb-8">{role === 'landlord' ? 'Let us help you find the perfect tenant.' : 'Let us help you find your perfect home.'}</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex items-center justify-center gap-2 text-brand-brown">
          <span className="text-sm font-medium">Redirecting you</span>
          <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1 }}><ArrowRight size={16} /></motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

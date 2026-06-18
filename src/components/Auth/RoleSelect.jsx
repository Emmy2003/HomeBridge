import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Building2, User, ShieldCheck } from 'lucide-react'
import useAuthStore from '../../store/authStore'

export default function RoleSelect() {
  const navigate = useNavigate()
  const setRole = useAuthStore((s) => s.setRole)

  const roles = [
    { id: 'tenant', label: 'I am a Tenant', description: 'Looking for a place to rent', icon: User, color: 'bg-brand-brown', hoverColor: 'hover:bg-brand-dark' },
    { id: 'landlord', label: 'I am a Landlord', description: 'Want to list my property', icon: Building2, color: 'bg-brand-accent', hoverColor: 'hover:bg-brand-brown' },
  ]

  const handleSelect = (role) => { setRole(role); navigate('/auth') }

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-lg">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-brown text-brand-cream mb-4">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-3xl font-bold text-brand-dark">HomeBridge</h1>
          <p className="text-brand-accent mt-2">Powered by TechForge Innovations</p>
        </div>
        <div className="glass-card rounded-3xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-brand-dark text-center mb-2">Welcome! Who are you?</h2>
          <p className="text-brand-accent text-center mb-8">Select your role to get started</p>
          <div className="space-y-4">
            {roles.map((role, index) => (
              <motion.button key={role.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 + 0.2 }}
                onClick={() => handleSelect(role.id)}
                className={`w-full flex items-center gap-4 p-5 rounded-2xl ${role.color} text-white ${role.hoverColor} transition-all duration-200 group`}>
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center"><role.icon size={24} /></div>
                <div className="text-left">
                  <h3 className="font-semibold text-lg">{role.label}</h3>
                  <p className="text-white/80 text-sm">{role.description}</p>
                </div>
                <div className="ml-auto w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors"><span className="text-lg">→</span></div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

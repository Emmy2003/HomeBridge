import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, User, Phone, Camera, ArrowLeft } from 'lucide-react'
import useAuthStore from '../../store/authStore'

export default function SignupForm({ onSwitch, onSuccess }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const fileInputRef = useRef(null)
  const { signup, isLoading, error, clearError, role } = useAuthStore()

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
    clearError()
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setAvatarPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Full name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (formData.phone.replace(/\D/g, '').length < 10) newErrors.phone = 'Invalid phone number'
    if (!formData.password.trim()) newErrors.password = 'Password is required'
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    if (!validate()) return
    const result = await signup({
      name: formData.name, email: formData.email, phone: formData.phone, avatar: avatarPreview,
    })
    if (result.success) onSuccess && onSuccess()
  }

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full">
      <button onClick={() => window.history.back()} className="flex items-center gap-2 text-brand-accent hover:text-brand-brown mb-6 transition-colors">
        <ArrowLeft size={18} /><span className="text-sm font-medium">Back</span>
      </button>
      <h2 className="text-2xl font-bold text-brand-dark mb-1">{role === 'landlord' ? 'Landlord Sign Up' : 'Tenant Sign Up'}</h2>
      <p className="text-brand-accent mb-6">Create your account to get started.</p>
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div onClick={() => fileInputRef.current?.click()} className="w-24 h-24 rounded-full bg-brand-light/50 border-2 border-dashed border-brand-accent/30 flex items-center justify-center cursor-pointer hover:border-brand-brown transition-colors overflow-hidden">
            {avatarPreview ? <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" /> : <Camera className="text-brand-accent" size={28} />}
          </div>
          <div onClick={() => fileInputRef.current?.click()} className="absolute -bottom-1 -right-1 w-8 h-8 bg-brand-brown rounded-full flex items-center justify-center cursor-pointer hover:bg-brand-dark transition-colors">
            <Camera size={14} className="text-white" />
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
        </div>
      </div>
      <p className="text-center text-xs text-brand-accent mb-6">Tap to add profile photo</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Full Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
            <input type="text" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="John Doe" className={`input-field pl-12 ${errors.name ? 'border-red-400' : ''}`} />
          </div>
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
            <input type="email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="you@example.com" className={`input-field pl-12 ${errors.email ? 'border-red-400' : ''}`} />
          </div>
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Phone Number</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
            <input type="tel" value={formData.phone} onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, ''))} placeholder="0801 234 5678" maxLength={11} className={`input-field pl-12 ${errors.phone ? 'border-red-400' : ''}`} />
          </div>
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
            <input type={showPassword ? 'text' : 'password'} value={formData.password} onChange={(e) => handleChange('password', e.target.value)} placeholder="Min. 6 characters" className={`input-field pl-12 pr-12 ${errors.password ? 'border-red-400' : ''}`} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-accent hover:text-brand-brown">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Confirm Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
            <input type={showPassword ? 'text' : 'password'} value={formData.confirmPassword} onChange={(e) => handleChange('confirmPassword', e.target.value)} placeholder="Repeat password" className={`input-field pl-12 pr-12 ${errors.confirmPassword ? 'border-red-400' : ''}`} />
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
        </div>
        {error && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-red-500 text-sm bg-red-50 p-3 rounded-xl">{error}</motion.p>}
        <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2">
          {isLoading ? <div className="w-5 h-5 border-2 border-brand-cream/30 border-t-brand-cream rounded-full animate-spin" /> : 'Create Account'}
        </button>
      </form>
      <div className="mt-6 text-center">
        <p className="text-brand-accent text-sm">Already have an account? <button onClick={onSwitch} className="text-brand-brown font-semibold hover:underline">Sign In</button></p>
      </div>
    </motion.div>
  )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Search, ShieldCheck, MessageCircle, CreditCard, MapPin, ArrowRight } from 'lucide-react'
import useAuthStore from '../store/authStore'

const slides = [
  { image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200', title: 'Find Your Perfect Home', subtitle: 'Discover verified properties in Bonny Island with ease.' },
  { image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', title: 'List Your Property', subtitle: 'Reach thousands of verified tenants looking for homes.' },
  { image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200', title: 'Secure Payments', subtitle: 'Pay rent safely with Paystack integration.' },
]

const features = [
  { icon: Search, title: 'Smart Search', desc: 'AI-powered filtering to find your ideal home.' },
  { icon: ShieldCheck, title: 'Verified Listings', desc: 'Every property is vetted for authenticity.' },
  { icon: MessageCircle, title: 'Direct Chat', desc: 'Message landlords instantly, no middlemen.' },
  { icon: CreditCard, title: 'Secure Pay', desc: 'Pay rent safely with Paystack integration.' },
]

export default function Landing() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { isAuthenticated, role } = useAuthStore()

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={currentSlide} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0">
            <img src={slides[currentSlide].image} alt={slides[currentSlide].title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/40 to-transparent" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="text-center max-w-2xl">
            <motion.div key={`text-${currentSlide}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">{slides[currentSlide].title}</h1>
              <p className="text-lg md:text-xl text-white/80 mb-8">{slides[currentSlide].subtitle}</p>
              <div className="flex items-center justify-center gap-4">
                {isAuthenticated ? (
                  <Link to={role === 'landlord' ? '/dashboard/landlord' : '/browse'} className="px-8 py-3.5 bg-brand-brown text-brand-cream font-semibold rounded-xl hover:bg-brand-dark transition-all inline-flex items-center gap-2">Go to Dashboard<ArrowRight size={18} /></Link>
                ) : (
                  <>
                    <Link to="/role-select" className="px-8 py-3.5 bg-brand-brown text-brand-cream font-semibold rounded-xl hover:bg-brand-dark transition-all">Get Started</Link>
                    <Link to="/browse" className="px-8 py-3.5 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/30 transition-all border border-white/20">Browse Listings</Link>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <button onClick={prevSlide} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/30 transition-colors"><ChevronLeft size={20} /></button>
          <div className="flex gap-2">
            {slides.map((_, i) => <button key={i} onClick={() => setCurrentSlide(i)} className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50'}`} />)}
          </div>
          <button onClick={nextSlide} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/30 transition-colors"><ChevronRight size={20} /></button>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-dark mb-3">Why HomeBridge?</h2>
          <p className="text-brand-accent max-w-lg mx-auto">The most trusted platform for finding and renting homes in Bonny Island.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-brand-brown/10 flex items-center justify-center mx-auto mb-4"><feature.icon size={28} className="text-brand-brown" /></div>
              <h3 className="font-bold text-brand-dark mb-2">{feature.title}</h3>
              <p className="text-sm text-brand-accent">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-brown/5 to-transparent" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Ready to find your home?</h2>
            <p className="text-brand-accent mb-8 max-w-md mx-auto">Join thousands of tenants and landlords on HomeBridge. Your perfect match is just a click away.</p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/role-select" className="px-8 py-3.5 bg-brand-brown text-brand-cream font-semibold rounded-xl hover:bg-brand-dark transition-all">Get Started</Link>
              <Link to="/terms" className="px-8 py-3.5 bg-white/80 text-brand-brown font-semibold rounded-xl border border-brand-light hover:bg-brand-cream transition-all">Learn More</Link>
            </div>
          </div>
        </div>
      </div>
      <footer className="border-t border-brand-light/50 bg-white/50">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-brown flex items-center justify-center"><ShieldCheck size={16} className="text-brand-cream" /></div>
              <span className="font-bold text-brand-dark">HomeBridge</span>
            </div>
            <p className="text-sm text-brand-accent">Powered by TechForge Innovations. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

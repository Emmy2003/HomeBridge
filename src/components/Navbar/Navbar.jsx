import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Home, Search, MessageSquare, LogOut, User, FileText, ShieldCheck } from 'lucide-react'
import useAuthStore from '../../store/authStore'
import useChatStore from '../../store/chatStore'
import Logo from '../../asset/logo.jpeg'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const menuRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, role, logout } = useAuthStore()
  const { conversations } = useChatStore()
  const unreadCount = conversations.reduce((sum, c) => sum + (c.unread || 0), 0)

  const isRouterApp = true // using React Router, not anchor scroll

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setIsOpen(false)
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const handleLogout = () => { logout(); navigate('/'); setIsOpen(false) }

  const navItems = [
    { path: '/', label: 'Home', icon: Home, show: true },
    { path: '/browse', label: 'Browse', icon: Search, show: isAuthenticated },
    { path: '/chat', label: 'Messages', icon: MessageSquare, show: isAuthenticated, badge: unreadCount },
    { path: '/terms', label: 'Terms', icon: FileText, show: true },
  ]

  const dashboardLink = role === 'landlord'
    ? { path: '/dashboard/landlord', label: 'Dashboard' }
    : role === 'tenant'
      ? { path: '/dashboard/tenant', label: 'Dashboard' }
      : null

  const isActive = (path) => location.pathname === path

  return (
    <div
      ref={menuRef}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ease-in-out ${isScrolled ? 'pt-2' : 'pt-5'}`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 select-none">
        <nav className={`transition-all duration-500 ease-in-out px-6 py-2 rounded-full flex items-center justify-between relative shadow-lg ${isScrolled
            ? 'bg-[#6b4423]/90 backdrop-blur-2xl border border-white/10 shadow-2xl'
            : 'bg-white/15 backdrop-blur-xl border border-white/20'
          }`}>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer group">
            <div className="h-10 w-14 relative flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <img src={Logo} alt="HomeBridge Logo" className="h-full w-full object-contain" />
            </div>
            <span className={`font-bold text-lg tracking-wide transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-[#6b4423]'}`}>
              Home<span className={isScrolled ? 'text-orange-200' : 'text-orange-600'}>Bridge</span>
            </span>
          </Link>

          {/* Animated Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden focus:outline-none transition-colors duration-300 z-50 p-2 ${isScrolled ? 'text-white' : 'text-[#6b4423]'}`}
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between relative">
              <span className={`w-full h-0.5 rounded-full transition-all duration-300 origin-left ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'} ${isOpen ? 'rotate-45 translate-x-1' : ''}`} />
              <span className={`w-full h-0.5 rounded-full transition-all duration-300 ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'} ${isOpen ? 'opacity-0 scale-0' : ''}`} />
              <span className={`w-full h-0.5 rounded-full transition-all duration-300 origin-left ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'} ${isOpen ? '-rotate-45 translate-x-1' : ''}`} />
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.filter(i => i.show).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 flex items-center gap-1.5 ${isScrolled
                    ? isActive(item.path) ? 'text-white' : 'text-stone-300 hover:text-white'
                    : isActive(item.path) ? 'text-[#6b4423]' : 'text-stone-600 hover:text-[#6b4423]'
                  }`}
              >
                <item.icon size={15} />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
                {/* Underline indicator */}
                <span className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 ${isActive(item.path) ? 'w-full' : 'w-0'
                  } ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'}`} />
              </Link>
            ))}
            {dashboardLink && (
              <Link
                to={dashboardLink.path}
                className={`relative px-3 py-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 ${isScrolled
                    ? isActive(dashboardLink.path) ? 'text-white' : 'text-stone-300 hover:text-white'
                    : isActive(dashboardLink.path) ? 'text-[#6b4423]' : 'text-stone-600 hover:text-[#6b4423]'
                  }`}
              >
                {dashboardLink.label}
                <span className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 ${isActive(dashboardLink.path) ? 'w-full' : 'w-0'
                  } ${isScrolled ? 'bg-white' : 'bg-[#6b4423]'}`} />
              </Link>
            )}
          </div>

          {/* Right: Auth Controls (desktop) */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors"
                >
                  {user?.avatar
                    ? <img src={user.avatar} alt="" className="w-7 h-7 rounded-full object-cover border border-white/20" />
                    : <div className={`w-7 h-7 rounded-full flex items-center justify-center ${isScrolled ? 'bg-white/20' : 'bg-[#6b4423]/20'}`}>
                      <User size={14} className={isScrolled ? 'text-white' : 'text-[#6b4423]'} />
                    </div>
                  }
                  <span className={`text-sm font-medium max-w-[100px] truncate ${isScrolled ? 'text-stone-200' : 'text-stone-700'}`}>
                    {user?.name?.split(' ')[0]}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className={`p-2 rounded-full transition-colors ${isScrolled ? 'text-stone-300 hover:text-white hover:bg-white/10' : 'text-stone-500 hover:text-[#6b4423] hover:bg-[#6b4423]/10'}`}
                >
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <Link
                to="/role-select"
                className={`font-semibold px-5 py-2 rounded-full text-sm transform active:scale-95 transition-all duration-300 shadow-md ${isScrolled
                    ? 'bg-white text-[#6b4423] hover:bg-orange-50'
                    : 'bg-[#6b4423] text-white hover:bg-[#523319]'
                  }`}
              >
                Get Started
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="md:hidden mt-2 bg-[#6b4423] border border-white/10 rounded-2xl shadow-2xl p-4"
            >
              <div className="space-y-1">
                {navItems.filter(i => i.show).map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${isActive(item.path)
                        ? 'bg-white/15 text-white'
                        : 'text-stone-300 hover:bg-white/10 hover:text-white'
                      }`}
                  >
                    <item.icon size={17} />
                    <span>{item.label}</span>
                    {item.badge > 0 && (
                      <span className="ml-auto w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}

                {dashboardLink && (
                  <Link
                    to={dashboardLink.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${isActive(dashboardLink.path)
                        ? 'bg-white/15 text-white'
                        : 'text-stone-300 hover:bg-white/10 hover:text-white'
                      }`}
                  >
                    {dashboardLink.label}
                  </Link>
                )}

                <div className="border-t border-white/10 pt-2 mt-2">
                  {isAuthenticated ? (
                    <>
                      <Link
                        to="/profile"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-stone-300 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        {user?.avatar
                          ? <img src={user.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
                          : <User size={17} />
                        }
                        <span>{user?.name?.split(' ')[0] || 'Profile'}</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-300 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut size={17} />
                        <span>Logout</span>
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/role-select"
                      onClick={() => setIsOpen(false)}
                      className="block text-center px-4 py-3 rounded-xl text-sm font-semibold bg-white text-[#6b4423] hover:bg-orange-50 transition-colors"
                    >
                      Get Started
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
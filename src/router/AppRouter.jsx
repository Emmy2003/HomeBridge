import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { useSession } from '../hooks/useSession'

import Navbar from '../components/Navbar/Navbar'
import RoleSelect from '../components/Auth/RoleSelect'
import LoginForm from '../components/Auth/LoginForm'
import SignupForm from '../components/Auth/SignupForm'
import OTPModal from '../components/Auth/OTPModal'
import WelcomeScreen from '../components/Auth/WelcomeScreen'
import Landing from '../pages/Landing'
import Browse from '../pages/Browse'
import Detail from '../pages/Detail'
import Terms from '../pages/Terms'
import LandlordDash from '../components/Dashboard/LandlordDash'
import TenantDash from '../components/Dashboard/TenantDash'
import AdminDash from '../components/Admin/AdminDash'
import ChatSidebar from '../components/Chat/ChatSidebar'
import ChatInterface from '../components/Chat/ChatInterface'

function AuthLayout() {
  const [showOTP, setShowOTP] = useState(false)
  const [isLogin, setIsLogin] = useState(true)
  const [otpPhone, setOtpPhone] = useState('')
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        {isLogin ? (
          <LoginForm onSwitch={() => setIsLogin(false)} onOTPSwitch={(phone) => { setOtpPhone(phone || ''); setShowOTP(true); }} />
        ) : (
          <SignupForm onSwitch={() => setIsLogin(true)} onSuccess={() => setShowOTP(true)} />
        )}
      </div>
      {showOTP && <OTPModal phone={otpPhone} onClose={() => setShowOTP(false)} onVerified={() => navigate('/welcome')} />}
    </div>
  )
}

function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, role } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/role-select" replace />
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) return <Navigate to="/" replace />
  return children
}

function ChatPage() {
  return (
    <div className="min-h-screen bg-brand-cream pt-20 flex">
      <div className="w-full max-w-6xl mx-auto flex h-[calc(100vh-5rem)]">
        <ChatSidebar />
        <ChatInterface />
      </div>
    </div>
  )
}

export default function AppRouter() {
  useSession()
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/listing/:id" element={<Detail />} />
        <Route path="/role-select" element={<RoleSelect />} />
        <Route path="/auth" element={<AuthLayout />} />
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route path="/dashboard/landlord" element={<ProtectedRoute allowedRoles={['landlord']}><LandlordDash /></ProtectedRoute>} />
        <Route path="/dashboard/tenant" element={<ProtectedRoute allowedRoles={['tenant']}><TenantDash /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDash /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

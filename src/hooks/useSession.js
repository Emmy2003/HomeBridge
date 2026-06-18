import { useEffect, useCallback } from 'react'
import useAuthStore from '../store/authStore'

const SESSION_DURATION = 30 * 60 * 1000
const WARNING_THRESHOLD = 5 * 60 * 1000

export function useSession() {
  const { isAuthenticated, sessionExpiry, logout, extendSession } = useAuthStore()

  const checkSession = useCallback(() => {
    if (!isAuthenticated || !sessionExpiry) return
    const now = Date.now()
    const timeLeft = sessionExpiry - now
    if (timeLeft <= 0) { logout(); return 'expired' }
    if (timeLeft <= WARNING_THRESHOLD) return 'warning'
    return 'active'
  }, [isAuthenticated, sessionExpiry, logout])

  useEffect(() => {
    if (!isAuthenticated) return
    const interval = setInterval(() => {
      const status = checkSession()
      if (status === 'expired') clearInterval(interval)
    }, 30000)
    return () => clearInterval(interval)
  }, [isAuthenticated, checkSession])

  useEffect(() => {
    if (!isAuthenticated) return
    const events = ['mousedown', 'keydown', 'touchstart', 'scroll']
    const handleActivity = () => extendSession()
    events.forEach(e => window.addEventListener(e, handleActivity, { passive: true }))
    return () => events.forEach(e => window.removeEventListener(e, handleActivity))
  }, [isAuthenticated, extendSession])

  return { checkSession, SESSION_DURATION, WARNING_THRESHOLD }
}

export default useSession

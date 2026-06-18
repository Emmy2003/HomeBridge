import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      role: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      sessionExpiry: null,
      onboardingComplete: false,

      setRole: (role) => set({ role }),

      login: async (credentials) => {
        set({ isLoading: true, error: null })
        try {
          await new Promise(r => setTimeout(r, 1200))
          const mockUser = {
            id: 'usr_' + Math.random().toString(36).substr(2, 9),
            name: credentials.name || credentials.email.split('@')[0],
            email: credentials.email,
            phone: credentials.phone || '',
            avatar: credentials.avatar || null,
            role: get().role,
            kycVerified: false,
            createdAt: new Date().toISOString(),
          }
          const sessionExpiry = Date.now() + 30 * 60 * 1000
          set({
            user: mockUser,
            isAuthenticated: true,
            isLoading: false,
            sessionExpiry,
            onboardingComplete: true,
          })
          return { success: true, user: mockUser }
        } catch (err) {
          set({ error: err.message, isLoading: false })
          return { success: false, error: err.message }
        }
      },

      signup: async (data) => {
        set({ isLoading: true, error: null })
        try {
          await new Promise(r => setTimeout(r, 1500))
          const mockUser = {
            id: 'usr_' + Math.random().toString(36).substr(2, 9),
            name: data.name,
            email: data.email,
            phone: data.phone,
            avatar: data.avatar || null,
            role: get().role,
            kycVerified: false,
            createdAt: new Date().toISOString(),
          }
          const sessionExpiry = Date.now() + 30 * 60 * 1000
          set({
            user: mockUser,
            isAuthenticated: true,
            isLoading: false,
            sessionExpiry,
            onboardingComplete: false,
          })
          return { success: true, user: mockUser }
        } catch (err) {
          set({ error: err.message, isLoading: false })
          return { success: false, error: err.message }
        }
      },

      verifyOTP: async (otp) => {
        set({ isLoading: true, error: null })
        try {
          await new Promise(r => setTimeout(r, 800))
          if (otp === '123456' || otp.length === 6) {
            const sessionExpiry = Date.now() + 30 * 60 * 1000
            set({ isLoading: false, sessionExpiry })
            return { success: true }
          }
          throw new Error('Invalid OTP code')
        } catch (err) {
          set({ error: err.message, isLoading: false })
          return { success: false, error: err.message }
        }
      },

      logout: () => {
        set({
          user: null, role: null, isAuthenticated: false,
          isLoading: false, error: null, sessionExpiry: null, onboardingComplete: false,
        })
      },

      updateProfile: (updates) => {
        set((state) => ({ user: state.user ? { ...state.user, ...updates } : null }))
      },

      extendSession: () => {
        set({ sessionExpiry: Date.now() + 30 * 60 * 1000 })
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'homebridge-auth',
      partialize: (state) => ({
        user: state.user, role: state.role,
        isAuthenticated: state.isAuthenticated, onboardingComplete: state.onboardingComplete,
      }),
    }
  )
)

export default useAuthStore

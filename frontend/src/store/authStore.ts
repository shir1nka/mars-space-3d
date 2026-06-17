import { create } from 'zustand'

interface AuthState {
  isAuthenticated: boolean
  user: any | null
  login: (token: string) => void
  logout: () => void
  setUser: (user: any) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: !!localStorage.getItem('access_token'),
  user: null,
  login: (token: string) => {
    localStorage.setItem('access_token', token)
    set({ isAuthenticated: true })
  },
  logout: () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    set({ isAuthenticated: false, user: null })
  },
  setUser: (user: any) => set({ user }),
}))

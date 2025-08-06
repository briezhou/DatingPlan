import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User, onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase/config'
import { authService } from '../services/firebase'

interface AuthContextType {
  currentUser: User | null
  login: (email: string, password: string) => Promise<User>
  register: (email: string, password: string, displayName: string) => Promise<User>
  logout: () => Promise<void>
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const login = async (email: string, password: string) => {
    try {
      setError(null)
      const user = await authService.login(email, password)
      return user
    } catch (err: any) {
      setError(err.message)
      throw err
    }
  }

  const register = async (email: string, password: string, displayName: string) => {
    try {
      setError(null)
      const user = await authService.register(email, password, displayName)
      return user
    } catch (err: any) {
      setError(err.message)
      throw err
    }
  }

  const logout = async () => {
    try {
      setError(null)
      await authService.logout()
    } catch (err: any) {
      setError(err.message)
      throw err
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user)
      setLoading(false)
    }, (error) => {
      console.error('Auth state change error:', error)
      setError(error.message)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const value = {
    currentUser,
    login,
    register,
    logout,
    loading
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-100">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 animate-spin">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 28C16 28 3 21 3 11.5C3 8.46243 5.46243 6 8.5 6C11.3137 6 13.5 8.18629 16 10C18.5 8.18629 20.6863 6 23.5 6C26.5376 6 29 8.46243 29 11.5C29 21 16 28 16 28Z" fill="#e54d4d" stroke="#d13333" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="text-pink-600 font-medium">正在加载...</p>
        </div>
      </div>
    )
  }

  return (
    <AuthContext.Provider value={value}>
      {error && (
        <div className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          {error}
        </div>
      )}
      {children}
    </AuthContext.Provider>
  )
}
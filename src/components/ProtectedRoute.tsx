import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/SimpleAuthContext'

interface ProtectedRouteProps {
  children: React.ReactNode
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { currentUser, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 animate-spin">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 28C16 28 3 21 3 11.5C3 8.46243 5.46243 6 8.5 6C11.3137 6 13.5 8.18629 16 10C18.5 8.18629 20.6863 6 23.5 6C26.5376 6 29 8.46243 29 11.5C29 21 16 28 16 28Z" fill="#e54d4d" stroke="#d13333" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="text-pink-600">验证中...</p>
        </div>
      </div>
    )
  }

  return currentUser ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  )
}

export default ProtectedRoute
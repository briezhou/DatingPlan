import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Navbar() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('登出失败:', error)
    }
  }

  return (
    <nav className="glass border-b border-romantic-pink-200/20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 heartbeat">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 28C16 28 3 21 3 11.5C3 8.46243 5.46243 6 8.5 6C11.3137 6 13.5 8.18629 16 10C18.5 8.18629 20.6863 6 23.5 6C26.5376 6 29 8.46243 29 11.5C29 21 16 28 16 28Z" fill="#e54d4d" stroke="#d13333" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-romantic-pink-600">约会计划</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {currentUser ? (
              <>
                <Link 
                  to="/dashboard" 
                  className="text-gray-700 hover:text-romantic-pink-600 transition-colors"
                >
                  我的计划
                </Link>
                <Link 
                  to="/create-plan" 
                  className="bg-romantic-pink-500 text-white px-4 py-2 rounded-lg hover:bg-romantic-pink-600 transition-colors"
                >
                  创建计划
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-romantic-pink-600 transition-colors"
                  >
                    <div className="w-8 h-8 bg-romantic-pink-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-romantic-pink-600">
                        {currentUser.displayName?.[0] || currentUser.email?.[0] || 'U'}
                      </span>
                    </div>
                  </button>
                  
                  {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 glass rounded-lg shadow-lg py-2 z-10">
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-gray-700 hover:bg-romantic-pink-50 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        个人资料
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-romantic-pink-50 transition-colors"
                      >
                        登出
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="text-gray-700 hover:text-romantic-pink-600 transition-colors"
                >
                  登录
                </Link>
                <Link 
                  to="/register" 
                  className="bg-romantic-pink-500 text-white px-4 py-2 rounded-lg hover:bg-romantic-pink-600 transition-colors"
                >
                  注册
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-romantic-pink-200/20">
            {currentUser ? (
              <div className="space-y-3">
                <Link 
                  to="/dashboard" 
                  className="block text-gray-700 hover:text-romantic-pink-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  我的计划
                </Link>
                <Link 
                  to="/create-plan" 
                  className="block text-gray-700 hover:text-romantic-pink-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  创建计划
                </Link>
                <Link 
                  to="/profile" 
                  className="block text-gray-700 hover:text-romantic-pink-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  个人资料
                </Link>
                <button
                  onClick={handleLogout}
                  className="block text-left text-gray-700 hover:text-romantic-pink-600 transition-colors"
                >
                  登出
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <Link 
                  to="/login" 
                  className="block text-gray-700 hover:text-romantic-pink-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  登录
                </Link>
                <Link 
                  to="/register" 
                  className="block text-gray-700 hover:text-romantic-pink-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  注册
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
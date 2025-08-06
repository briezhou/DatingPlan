import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/SimpleAuthContext'
import SimpleNavbar from './components/SimpleNavbar'
import SimpleHome from './pages/SimpleHome'
import SimpleLogin from './pages/SimpleLogin'
import SimpleRegister from './pages/SimpleRegister'
import SimpleDashboard from './pages/SimpleDashboard'
import DebugFirebase from './pages/DebugFirebase'
import ProtectedRoute from './components/ProtectedRoute'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100">
          <SimpleNavbar />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<SimpleHome />} />
              <Route path="/login" element={<SimpleLogin />} />
              <Route path="/register" element={<SimpleRegister />} />
              <Route path="/debug" element={<DebugFirebase />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <SimpleDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/create-plan" 
                element={
                  <ProtectedRoute>
                    <div className="text-center py-20">
                      <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-12 shadow-xl max-w-2xl mx-auto">
                        <h1 className="text-3xl font-bold text-pink-600 mb-4">🌟 创建约会计划</h1>
                        <p className="text-gray-600 mb-6">约会计划创建功能即将推出</p>
                        <div className="text-6xl mb-4">💕</div>
                        <p className="text-gray-500">敬请期待...</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <div className="text-center py-20">
                      <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-12 shadow-xl max-w-2xl mx-auto">
                        <h1 className="text-3xl font-bold text-pink-600 mb-4">👤 个人资料</h1>
                        <p className="text-gray-600 mb-6">个人资料管理功能即将推出</p>
                        <div className="text-6xl mb-4">⚙️</div>
                        <p className="text-gray-500">敬请期待...</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route path="/about" element={
                <div className="text-center py-20">
                  <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-12 shadow-xl max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold text-pink-600 mb-6">✨ 功能介绍</h1>
                    <p className="text-gray-600 text-lg mb-8">约会计划应用的完整功能状态</p>
                    <div className="grid md:grid-cols-2 gap-8 text-left">
                      <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                        <h3 className="font-bold text-green-700 mb-3">✅ 已完成功能</h3>
                        <ul className="text-gray-600 space-y-2 text-sm">
                          <li>• ✅ Firebase 用户认证</li>
                          <li>• ✅ 用户注册登录</li>
                          <li>• ✅ 路由保护</li>
                          <li>• ✅ 响应式设计</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                        <h3 className="font-bold text-blue-700 mb-3">🚀 开发中功能</h3>
                        <ul className="text-gray-600 space-y-2 text-sm">
                          <li>• 🔄 约会计划创建</li>
                          <li>• 🔄 个人偏好设置</li>
                          <li>• 🔄 约会历史记录</li>
                          <li>• 🔄 计划分享功能</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              } />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
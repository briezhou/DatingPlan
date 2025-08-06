import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// 最简版本的应用，确保能正常显示
function SimpleApp() {
  const handleRegister = async () => {
    try {
      // 直接导入Firebase函数进行测试
      const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth')
      const { auth } = await import('./firebase/config')
      
      const email = 'test@example.com'
      const password = '123456'
      const displayName = '测试用户'
      
      console.log('开始注册...')
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      console.log('注册成功，更新用户资料...')
      await updateProfile(userCredential.user, { displayName })
      console.log('用户资料更新成功:', userCredential.user)
      
      alert('注册成功！检查浏览器控制台查看详情')
    } catch (error: any) {
      console.error('注册失败:', error)
      alert(`注册失败: ${error.message}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 flex items-center justify-center">
      <div className="bg-white bg-opacity-90 rounded-2xl p-8 shadow-xl max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-pink-600 mb-4">💕 约会计划测试</h1>
          <p className="text-gray-600">Firebase连接测试页面</p>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-medium mb-2">Firebase配置状态:</h3>
            <ul className="text-sm space-y-1">
              <li>API Key: {import.meta.env.VITE_FIREBASE_API_KEY ? '✅ 已设置' : '❌ 未设置'}</li>
              <li>Project ID: {import.meta.env.VITE_FIREBASE_PROJECT_ID || '❌ 未设置'}</li>
              <li>Auth Domain: {import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ? '✅ 已设置' : '❌ 未设置'}</li>
            </ul>
          </div>

          <button
            onClick={handleRegister}
            className="w-full bg-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-pink-600 transition-colors"
          >
            🚀 测试Firebase注册
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              测试邮箱: test@example.com<br/>
              测试密码: 123456
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SimpleApp />
  </React.StrictMode>,
)
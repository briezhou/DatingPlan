import { useState } from 'react'
import { auth } from '../firebase/config'
import { authService } from '../services/firebase'

function DebugFirebase() {
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('123456')
  const [displayName, setDisplayName] = useState('测试用户')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const testFirebaseConnection = () => {
    setResult(`Firebase配置状态:
- API Key: ${process.env.VITE_FIREBASE_API_KEY ? '已设置' : '未设置'}
- Auth Domain: ${process.env.VITE_FIREBASE_AUTH_DOMAIN}
- Project ID: ${process.env.VITE_FIREBASE_PROJECT_ID}
- Auth实例: ${auth ? '已初始化' : '未初始化'}
`)
  }

  const testRegister = async () => {
    setLoading(true)
    try {
      setResult('开始注册测试...')
      const user = await authService.register(email, password, displayName)
      setResult(`注册成功！
用户ID: ${user.uid}
邮箱: ${user.email}
显示名: ${user.displayName}`)
    } catch (error: any) {
      setResult(`注册失败: ${error.message}
错误代码: ${error.code}
完整错误: ${JSON.stringify(error, null, 2)}`)
    } finally {
      setLoading(false)
    }
  }

  const testLogin = async () => {
    setLoading(true)
    try {
      setResult('开始登录测试...')
      const user = await authService.login(email, password)
      setResult(`登录成功！
用户ID: ${user.uid}
邮箱: ${user.email}
显示名: ${user.displayName}`)
    } catch (error: any) {
      setResult(`登录失败: ${error.message}
错误代码: ${error.code}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
        <h1 className="text-2xl font-bold mb-6">🔧 Firebase连接调试</h1>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">邮箱</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">昵称</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
        </div>

        <div className="space-x-4 mb-6">
          <button
            onClick={testFirebaseConnection}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            检查连接
          </button>
          <button
            onClick={testRegister}
            disabled={loading}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
          >
            {loading ? '注册中...' : '测试注册'}
          </button>
          <button
            onClick={testLogin}
            disabled={loading}
            className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 disabled:opacity-50"
          >
            {loading ? '登录中...' : '测试登录'}
          </button>
        </div>

        {result && (
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-medium mb-2">结果:</h3>
            <pre className="text-sm whitespace-pre-wrap">{result}</pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default DebugFirebase
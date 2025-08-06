import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/SimpleAuthContext'

function SimpleDashboard() {
  const { currentUser } = useAuth()

  return (
    <div className="max-w-6xl mx-auto">
      {/* 欢迎区域 */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          欢迎回来，{currentUser?.displayName || '亲爱的用户'}！💕
        </h1>
        <p className="text-lg text-gray-600">
          准备规划下一次浪漫的约会吗？
        </p>
      </div>

      {/* 快速操作 */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <Link
          to="/create-plan"
          className="group bg-gradient-to-r from-pink-500 to-rose-500 text-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">✨ 创建新计划</h3>
              <p className="opacity-90">开始规划一个新的约会</p>
            </div>
            <div className="text-4xl group-hover:scale-110 transition-transform">
              💕
            </div>
          </div>
        </Link>

        <Link
          to="/profile"
          className="group bg-white bg-opacity-80 backdrop-blur-sm border-2 border-pink-200 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">⚙️ 个人设置</h3>
              <p className="text-gray-600">管理偏好和资料</p>
            </div>
            <div className="text-4xl group-hover:scale-110 transition-transform">
              👤
            </div>
          </div>
        </Link>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-lg p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-pink-600 mb-2">0</div>
          <div className="text-gray-600 text-sm">总计划数</div>
        </div>
        <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-lg p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-green-600 mb-2">0</div>
          <div className="text-gray-600 text-sm">已完成</div>
        </div>
        <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-lg p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-blue-600 mb-2">0</div>
          <div className="text-gray-600 text-sm">进行中</div>
        </div>
        <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-lg p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-purple-600 mb-2">0</div>
          <div className="text-gray-600 text-sm">收藏数</div>
        </div>
      </div>

      {/* 最近的计划 */}
      <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">📅 最近的计划</h2>
        
        <div className="text-center py-12">
          <div className="text-6xl mb-4">💕</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            还没有约会计划
          </h3>
          <p className="text-gray-500 mb-6">
            创建您的第一个浪漫约会计划吧！
          </p>
          <Link
            to="/create-plan"
            className="inline-block bg-pink-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-pink-600 transition-colors transform hover:scale-105"
          >
            🌟 开始创建
          </Link>
        </div>
      </div>

      {/* 推荐约会想法 */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">💡 约会灵感</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-pink-100 to-rose-100 p-6 rounded-xl">
            <div className="text-2xl mb-3">🍽️</div>
            <h3 className="font-semibold text-gray-800 mb-2">浪漫晚餐</h3>
            <p className="text-gray-600 text-sm">烛光晚餐，品尝美食</p>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-6 rounded-xl">
            <div className="text-2xl mb-3">🌅</div>
            <h3 className="font-semibold text-gray-800 mb-2">日出观赏</h3>
            <p className="text-gray-600 text-sm">一起看日出的美好</p>
          </div>
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-6 rounded-xl">
            <div className="text-2xl mb-3">🎭</div>
            <h3 className="font-semibold text-gray-800 mb-2">文艺体验</h3>
            <p className="text-gray-600 text-sm">博物馆、展览、音乐会</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SimpleDashboard
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { firestoreService, DatePlan } from '../services/firebase'

function Dashboard() {
  const { currentUser } = useAuth()
  const [plans, setPlans] = useState<DatePlan[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadPlans = async () => {
      if (!currentUser) return

      try {
        setLoading(true)
        const userPlans = await firestoreService.getUserPlans(currentUser.uid)
        setPlans(userPlans)
      } catch (err) {
        console.error('加载计划失败:', err)
        setError('加载计划失败，请刷新页面重试')
      } finally {
        setLoading(false)
      }
    }

    loadPlans()
  }, [currentUser])

  const getCategoryIcon = (category: DatePlan['category']) => {
    switch (category) {
      case 'dining': return '🍽️'
      case 'outdoor': return '🌳'
      case 'cultural': return '🎭'
      case 'entertainment': return '🎪'
      case 'romantic': return '💕'
      default: return '📅'
    }
  }

  const getCategoryName = (category: DatePlan['category']) => {
    switch (category) {
      case 'dining': return '美食约会'
      case 'outdoor': return '户外活动'
      case 'cultural': return '文化体验'
      case 'entertainment': return '娱乐休闲'
      case 'romantic': return '浪漫时光'
      default: return '其他'
    }
  }

  const getStatusColor = (status: DatePlan['status']) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-600'
      case 'planned': return 'bg-warm-gold-100 text-warm-gold-700'
      case 'completed': return 'bg-green-100 text-green-700'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  const getStatusName = (status: DatePlan['status']) => {
    switch (status) {
      case 'draft': return '草稿'
      case 'planned': return '已安排'
      case 'completed': return '已完成'
      default: return '未知'
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-romantic-pink-500"></div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* 页面标题 */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            我的约会计划
          </h1>
          <p className="text-gray-600">
            欢迎回来，{currentUser?.displayName || '亲爱的用户'}！
          </p>
        </div>
        <Link
          to="/create-plan"
          className="bg-romantic-pink-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-romantic-pink-600 transition-colors card-shadow"
        >
          ✨ 创建新计划
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="glass rounded-lg p-6 text-center card-shadow">
          <div className="text-2xl font-bold text-romantic-pink-600 mb-1">
            {plans.length}
          </div>
          <div className="text-gray-600">总计划数</div>
        </div>
        <div className="glass rounded-lg p-6 text-center card-shadow">
          <div className="text-2xl font-bold text-warm-gold-600 mb-1">
            {plans.filter(p => p.status === 'planned').length}
          </div>
          <div className="text-gray-600">已安排</div>
        </div>
        <div className="glass rounded-lg p-6 text-center card-shadow">
          <div className="text-2xl font-bold text-green-600 mb-1">
            {plans.filter(p => p.status === 'completed').length}
          </div>
          <div className="text-gray-600">已完成</div>
        </div>
        <div className="glass rounded-lg p-6 text-center card-shadow">
          <div className="text-2xl font-bold text-gray-600 mb-1">
            {plans.filter(p => p.status === 'draft').length}
          </div>
          <div className="text-gray-600">草稿</div>
        </div>
      </div>

      {/* 计划列表 */}
      {plans.length === 0 ? (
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
            className="inline-block bg-romantic-pink-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-romantic-pink-600 transition-colors"
          >
            开始创建
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Link
              key={plan.id}
              to={`/plan/${plan.id}`}
              className="block glass rounded-lg p-6 card-shadow hover:shadow-lg transition-all transform hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getCategoryIcon(plan.category)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 truncate">
                      {plan.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {getCategoryName(plan.category)}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(plan.status)}`}>
                  {getStatusName(plan.status)}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {plan.description}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <span>📍 {plan.location}</span>
                  <span>💰 ¥{plan.budget}</span>
                </div>
                <div className="flex items-center">
                  {'⭐'.repeat(plan.romanticLevel)}
                </div>
              </div>

              <div className="mt-3 text-xs text-gray-400">
                {plan.scheduledDate 
                  ? `安排在 ${plan.scheduledDate.toDate().toLocaleDateString()}`
                  : `创建于 ${plan.createdAt.toDate().toLocaleDateString()}`
                }
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard
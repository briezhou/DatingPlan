import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { firestoreService, DatePlan } from '../services/firebase'

function PlanDetail() {
  const { id } = useParams<{ id: string }>()
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  
  const [plan, setPlan] = useState<DatePlan | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    // 由于我们没有单独的获取单个计划的方法，这里先用空的占位
    // 实际项目中应该实现 firestoreService.getPlan(id) 方法
    setLoading(false)
    
    // 临时模拟数据
    if (id) {
      setPlan({
        id,
        title: '浪漫晚餐',
        description: '精心准备的烛光晚餐，在温馨的餐厅享受二人世界',
        category: 'dining',
        location: '市中心法式餐厅',
        budget: 500,
        duration: 180,
        romanticLevel: 5,
        userId: currentUser?.uid || '',
        status: 'planned',
        createdAt: { toDate: () => new Date() } as any,
        scheduledDate: { toDate: () => new Date(Date.now() + 86400000) } as any,
        tags: ['浪漫', '法式', '烛光']
      })
    }
  }, [id, currentUser])

  const handleStatusChange = async (newStatus: DatePlan['status']) => {
    if (!plan || !currentUser) return

    try {
      setUpdating(true)
      await firestoreService.updatePlan(plan.id!, { status: newStatus })
      setPlan(prev => prev ? { ...prev, status: newStatus } : null)
    } catch (err) {
      console.error('更新状态失败:', err)
      setError('更新状态失败，请重试')
    } finally {
      setUpdating(false)
    }
  }

  const handleDelete = async () => {
    if (!plan || !currentUser) return
    
    if (!confirm('确定要删除这个约会计划吗？此操作无法撤销。')) {
      return
    }

    try {
      setUpdating(true)
      await firestoreService.deletePlan(plan.id!)
      navigate('/dashboard')
    } catch (err) {
      console.error('删除计划失败:', err)
      setError('删除计划失败，请重试')
      setUpdating(false)
    }
  }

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
      case 'draft': return 'bg-gray-100 text-gray-600 border-gray-300'
      case 'planned': return 'bg-warm-gold-100 text-warm-gold-700 border-warm-gold-300'
      case 'completed': return 'bg-green-100 text-green-700 border-green-300'
      default: return 'bg-gray-100 text-gray-600 border-gray-300'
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

  if (!plan) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">计划不存在</h2>
        <p className="text-gray-500 mb-6">可能已被删除或您没有访问权限</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-romantic-pink-500 text-white px-6 py-3 rounded-lg hover:bg-romantic-pink-600 transition-colors"
        >
          返回仪表板
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="glass rounded-2xl p-8 card-shadow">
        {/* 头部信息 */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center space-x-4">
            <div className="text-4xl">{getCategoryIcon(plan.category)}</div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {plan.title}
              </h1>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="bg-romantic-pink-100 text-romantic-pink-700 px-3 py-1 rounded-full">
                  {getCategoryName(plan.category)}
                </span>
                <span className={`px-3 py-1 rounded-full border ${getStatusColor(plan.status)}`}>
                  {getStatusName(plan.status)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              返回
            </button>
            <button
              onClick={handleDelete}
              disabled={updating}
              className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
            >
              删除
            </button>
          </div>
        </div>

        {/* 计划详情 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 主要内容 */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">计划描述</h3>
              <p className="text-gray-600 leading-relaxed">{plan.description}</p>
            </div>

            {plan.tags && plan.tags.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">标签</h3>
                <div className="flex flex-wrap gap-2">
                  {plan.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-soft-purple-100 text-soft-purple-700 px-3 py-1 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 侧边信息 */}
          <div className="space-y-6">
            <div className="bg-white/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">约会信息</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-romantic-pink-600">📍</span>
                  <div>
                    <div className="text-sm text-gray-500">地点</div>
                    <div className="font-medium">{plan.location}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-warm-gold-600">💰</span>
                  <div>
                    <div className="text-sm text-gray-500">预算</div>
                    <div className="font-medium">¥{plan.budget}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-soft-purple-600">⏱️</span>
                  <div>
                    <div className="text-sm text-gray-500">时长</div>
                    <div className="font-medium">{plan.duration} 分钟</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-warm-gold-600">⭐</span>
                  <div>
                    <div className="text-sm text-gray-500">浪漫指数</div>
                    <div className="font-medium">
                      {'⭐'.repeat(plan.romanticLevel)} ({plan.romanticLevel}/5)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 日期信息 */}
            <div className="bg-white/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">时间安排</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-500">创建时间</div>
                  <div className="font-medium">
                    {plan.createdAt.toDate().toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
                {plan.scheduledDate && (
                  <div>
                    <div className="text-sm text-gray-500">计划日期</div>
                    <div className="font-medium text-romantic-pink-600">
                      {plan.scheduledDate.toDate().toLocaleDateString('zh-CN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 状态管理 */}
            <div className="bg-white/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">状态管理</h3>
              <div className="space-y-2">
                <button
                  onClick={() => handleStatusChange('draft')}
                  disabled={updating || plan.status === 'draft'}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    plan.status === 'draft'
                      ? 'bg-gray-100 text-gray-600'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  📝 草稿
                </button>
                <button
                  onClick={() => handleStatusChange('planned')}
                  disabled={updating || plan.status === 'planned'}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    plan.status === 'planned'
                      ? 'bg-warm-gold-100 text-warm-gold-700'
                      : 'hover:bg-warm-gold-50 text-gray-700'
                  }`}
                >
                  📅 已安排
                </button>
                <button
                  onClick={() => handleStatusChange('completed')}
                  disabled={updating || plan.status === 'completed'}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    plan.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : 'hover:bg-green-50 text-gray-700'
                  }`}
                >
                  ✅ 已完成
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlanDetail
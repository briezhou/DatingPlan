import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { firestoreService, DatePlan } from '../services/firebase'
import { Timestamp } from 'firebase/firestore'

function CreatePlan() {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'romantic' as DatePlan['category'],
    location: '',
    budget: '',
    duration: '',
    romanticLevel: 5,
    scheduledDate: '',
    tags: ''
  })
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!currentUser) {
      setError('请先登录')
      return
    }

    if (!formData.title || !formData.description || !formData.location || !formData.budget) {
      setError('请填写所有必填字段')
      return
    }

    try {
      setLoading(true)
      setError('')

      const planData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        location: formData.location,
        budget: parseInt(formData.budget),
        duration: parseInt(formData.duration) || 120,
        romanticLevel: formData.romanticLevel,
        userId: currentUser.uid,
        status: 'draft' as DatePlan['status'],
        scheduledDate: formData.scheduledDate ? Timestamp.fromDate(new Date(formData.scheduledDate)) : undefined,
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : []
      }

      const planId = await firestoreService.createPlan(planData)
      navigate(`/plan/${planId}`)
    } catch (err) {
      console.error('创建计划失败:', err)
      setError('创建计划失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const categories = [
    { value: 'romantic', label: '浪漫时光', icon: '💕' },
    { value: 'dining', label: '美食约会', icon: '🍽️' },
    { value: 'outdoor', label: '户外活动', icon: '🌳' },
    { value: 'cultural', label: '文化体验', icon: '🎭' },
    { value: 'entertainment', label: '娱乐休闲', icon: '🎪' }
  ]

  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass rounded-2xl p-8 card-shadow">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            ✨ 创建约会计划
          </h1>
          <p className="text-gray-600">
            精心规划每一个浪漫细节，创造难忘的回忆
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 计划标题 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              计划标题 *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-romantic-pink-500 focus:border-romantic-pink-500 transition-colors"
              placeholder="给你们的约会起个浪漫的名字"
              disabled={loading}
            />
          </div>

          {/* 计划描述 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              计划描述 *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-romantic-pink-500 focus:border-romantic-pink-500 transition-colors"
              placeholder="详细描述这次约会的安排和亮点..."
              disabled={loading}
            />
          </div>

          {/* 约会类型 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              约会类型
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {categories.map(category => (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => handleInputChange('category', category.value)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    formData.category === category.value
                      ? 'border-romantic-pink-500 bg-romantic-pink-50'
                      : 'border-gray-200 hover:border-romantic-pink-300'
                  }`}
                  disabled={loading}
                >
                  <div className="text-2xl mb-1">{category.icon}</div>
                  <div className="text-sm font-medium">{category.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 地点和预算 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                约会地点 *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-romantic-pink-500 focus:border-romantic-pink-500 transition-colors"
                placeholder="约会地点"
                disabled={loading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                预算 (元) *
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-romantic-pink-500 focus:border-romantic-pink-500 transition-colors"
                placeholder="约会预算"
                disabled={loading}
              />
            </div>
          </div>

          {/* 时长和浪漫指数 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                约会时长 (分钟)
              </label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-romantic-pink-500 focus:border-romantic-pink-500 transition-colors"
                placeholder="120"
                disabled={loading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                浪漫指数 ⭐
              </label>
              <div className="flex items-center space-x-2 mt-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleInputChange('romanticLevel', star)}
                    className={`text-2xl transition-colors ${
                      star <= formData.romanticLevel 
                        ? 'text-warm-gold-500' 
                        : 'text-gray-300 hover:text-warm-gold-300'
                    }`}
                    disabled={loading}
                  >
                    ⭐
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 计划日期 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              计划约会日期
            </label>
            <input
              type="datetime-local"
              value={formData.scheduledDate}
              onChange={(e) => handleInputChange('scheduledDate', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-romantic-pink-500 focus:border-romantic-pink-500 transition-colors"
              disabled={loading}
            />
          </div>

          {/* 标签 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              标签 (可选)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => handleInputChange('tags', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-romantic-pink-500 focus:border-romantic-pink-500 transition-colors"
              placeholder="用逗号分隔，如：户外,浪漫,特别"
              disabled={loading}
            />
          </div>

          {/* 提交按钮 */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-romantic-pink-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-romantic-pink-600 focus:ring-2 focus:ring-romantic-pink-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '创建中...' : '💕 创建计划'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePlan
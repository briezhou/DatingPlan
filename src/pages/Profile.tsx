import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { preferencesService, UserPreferences } from '../services/firebase'

function Profile() {
  const { currentUser, logout } = useAuth()
  const [, setPreferences] = useState<UserPreferences | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [formData, setFormData] = useState({
    budgetRange: [100, 500] as [number, number],
    preferredCategories: [] as string[],
    locationPreference: '',
    romanticLevelPreference: 5
  })

  useEffect(() => {
    const loadPreferences = async () => {
      if (!currentUser) return

      try {
        setLoading(true)
        const userPrefs = await preferencesService.getUserPreferences(currentUser.uid)
        if (userPrefs) {
          setPreferences(userPrefs)
          setFormData({
            budgetRange: userPrefs.budgetRange,
            preferredCategories: userPrefs.preferredCategories,
            locationPreference: userPrefs.locationPreference,
            romanticLevelPreference: userPrefs.romanticLevelPreference
          })
        }
      } catch (err) {
        console.error('加载偏好设置失败:', err)
        setError('加载偏好设置失败')
      } finally {
        setLoading(false)
      }
    }

    loadPreferences()
  }, [currentUser])

  const handleSavePreferences = async () => {
    if (!currentUser) return

    try {
      setSaving(true)
      setError('')
      
      const prefsData = {
        userId: currentUser.uid,
        budgetRange: formData.budgetRange,
        preferredCategories: formData.preferredCategories as any,
        locationPreference: formData.locationPreference,
        romanticLevelPreference: formData.romanticLevelPreference
      }

      await preferencesService.savePreferences(prefsData)
      setSuccess('偏好设置已保存')
      
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      console.error('保存偏好设置失败:', err)
      setError('保存偏好设置失败，请重试')
    } finally {
      setSaving(false)
    }
  }

  const handleCategoryToggle = (category: string) => {
    setFormData(prev => ({
      ...prev,
      preferredCategories: prev.preferredCategories.includes(category)
        ? prev.preferredCategories.filter(c => c !== category)
        : [...prev.preferredCategories, category]
    }))
  }

  const categories = [
    { value: 'romantic', label: '浪漫时光', icon: '💕' },
    { value: 'dining', label: '美食约会', icon: '🍽️' },
    { value: 'outdoor', label: '户外活动', icon: '🌳' },
    { value: 'cultural', label: '文化体验', icon: '🎭' },
    { value: 'entertainment', label: '娱乐休闲', icon: '🎪' }
  ]

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-romantic-pink-500"></div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="glass rounded-2xl p-8 card-shadow">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-romantic-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl font-bold text-romantic-pink-600">
              {currentUser?.displayName?.[0] || currentUser?.email?.[0] || 'U'}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            个人资料
          </h1>
          <p className="text-gray-600">
            管理您的账户信息和约会偏好
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg mb-6">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 基本信息 */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">基本信息</h3>
              <div className="bg-white/50 rounded-lg p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    昵称
                  </label>
                  <input
                    type="text"
                    value={currentUser?.displayName || ''}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    邮箱地址
                  </label>
                  <input
                    type="email"
                    value={currentUser?.email || ''}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    注册时间
                  </label>
                  <input
                    type="text"
                    value={currentUser?.metadata.creationTime ? 
                      new Date(currentUser.metadata.creationTime).toLocaleDateString('zh-CN') : 
                      '未知'
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                    disabled
                  />
                </div>
              </div>
            </div>

            {/* 账户操作 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">账户操作</h3>
              <div className="bg-white/50 rounded-lg p-6">
                <button
                  onClick={logout}
                  className="w-full bg-red-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-600 transition-colors"
                >
                  退出登录
                </button>
              </div>
            </div>
          </div>

          {/* 约会偏好 */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">约会偏好</h3>
              <div className="bg-white/50 rounded-lg p-6 space-y-6">
                {/* 预算范围 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    预算范围 (¥{formData.budgetRange[0]} - ¥{formData.budgetRange[1]})
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="50"
                      max="2000"
                      step="50"
                      value={formData.budgetRange[0]}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        budgetRange: [parseInt(e.target.value), prev.budgetRange[1]]
                      }))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <input
                      type="range"
                      min="50"
                      max="2000"
                      step="50"
                      value={formData.budgetRange[1]}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        budgetRange: [prev.budgetRange[0], parseInt(e.target.value)]
                      }))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* 偏好类型 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    偏好的约会类型
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map(category => (
                      <button
                        key={category.value}
                        type="button"
                        onClick={() => handleCategoryToggle(category.value)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          formData.preferredCategories.includes(category.value)
                            ? 'border-romantic-pink-500 bg-romantic-pink-50'
                            : 'border-gray-200 hover:border-romantic-pink-300'
                        }`}
                      >
                        <div className="text-xl mb-1">{category.icon}</div>
                        <div className="text-xs font-medium">{category.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 地点偏好 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    地点偏好
                  </label>
                  <select
                    value={formData.locationPreference}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      locationPreference: e.target.value
                    }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-romantic-pink-500 focus:border-romantic-pink-500"
                  >
                    <option value="">选择偏好地点</option>
                    <option value="city_center">市中心</option>
                    <option value="suburbs">郊区</option>
                    <option value="waterfront">海边/湖边</option>
                    <option value="mountains">山区</option>
                    <option value="parks">公园</option>
                  </select>
                </div>

                {/* 浪漫指数偏好 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    偏好浪漫指数 ⭐
                  </label>
                  <div className="flex items-center justify-center space-x-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData(prev => ({
                          ...prev,
                          romanticLevelPreference: star
                        }))}
                        className={`text-3xl transition-colors ${
                          star <= formData.romanticLevelPreference 
                            ? 'text-warm-gold-500' 
                            : 'text-gray-300 hover:text-warm-gold-300'
                        }`}
                      >
                        ⭐
                      </button>
                    ))}
                  </div>
                </div>

                {/* 保存按钮 */}
                <button
                  onClick={handleSavePreferences}
                  disabled={saving}
                  className="w-full bg-romantic-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-romantic-pink-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? '保存中...' : '💕 保存偏好设置'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
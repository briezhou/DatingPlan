import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Home() {
  const { currentUser } = useAuth()

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="text-center py-20">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            💕 约会计划
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            用心规划每一次浪漫时光，让爱情在精心安排的约会中绽放光彩
          </p>
          
          {currentUser ? (
            <div className="space-x-4">
              <Link
                to="/dashboard"
                className="inline-block bg-romantic-pink-500 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-romantic-pink-600 transition-all transform hover:scale-105 card-shadow"
              >
                查看我的计划
              </Link>
              <Link
                to="/create-plan"
                className="inline-block bg-warm-gold-500 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-warm-gold-600 transition-all transform hover:scale-105 card-shadow"
              >
                创建新计划
              </Link>
            </div>
          ) : (
            <div className="space-x-4">
              <Link
                to="/register"
                className="inline-block bg-romantic-pink-500 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-romantic-pink-600 transition-all transform hover:scale-105 card-shadow"
              >
                开始规划约会
              </Link>
              <Link
                to="/login"
                className="inline-block border-2 border-romantic-pink-500 text-romantic-pink-600 px-8 py-4 rounded-lg text-lg font-medium hover:bg-romantic-pink-50 transition-all"
              >
                登录账户
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            为什么选择约会计划？
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            我们提供一站式约会规划服务，让每一次约会都成为美好回忆
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 glass rounded-2xl card-shadow hover:shadow-lg transition-all">
            <div className="text-4xl mb-4">🌹</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">浪漫氛围</h3>
            <p className="text-gray-600">
              精心设计的浪漫界面，营造温馨甜蜜的使用体验，让规划约会本身就充满仪式感
            </p>
          </div>
          
          <div className="text-center p-8 glass rounded-2xl card-shadow hover:shadow-lg transition-all">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">随时随地</h3>
            <p className="text-gray-600">
              支持PWA技术，可安装到手机桌面，离线也能查看约会计划，随时随地管理您的浪漫时光
            </p>
          </div>
          
          <div className="text-center p-8 glass rounded-2xl card-shadow hover:shadow-lg transition-all">
            <div className="text-4xl mb-4">💕</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">个性定制</h3>
            <p className="text-gray-600">
              根据你们的喜好和预算，量身定制专属约会计划，每一次约会都是独一无二的体验
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20">
        <div className="glass rounded-2xl p-12 card-shadow">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            开启你们的浪漫旅程
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            现在就开始规划下一次约会吧，让每一个瞬间都值得珍藏
          </p>
          
          {!currentUser && (
            <Link
              to="/register"
              className="inline-block gold-gradient text-white px-10 py-4 rounded-lg text-lg font-medium transition-all transform hover:scale-105 card-shadow"
            >
              免费注册，立即开始 ✨
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home
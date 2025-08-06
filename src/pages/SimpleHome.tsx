import { Link } from 'react-router-dom'

function SimpleHome() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="text-center py-20">
        <div className="animate-fade-in">
          <div className="mb-8">
            <div className="text-8xl mb-4 animate-bounce">💕</div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            约会计划
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            用心规划每一次浪漫时光，让爱情在精心安排的约会中绽放光彩
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="inline-block bg-pink-500 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-pink-600 transition-all transform hover:scale-105 shadow-lg"
            >
              ✨ 开始规划约会
            </Link>
            <Link
              to="/about"
              className="inline-block border-2 border-pink-500 text-pink-600 px-8 py-4 rounded-lg text-lg font-medium hover:bg-pink-50 transition-all"
            >
              📖 了解更多
            </Link>
          </div>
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
          <div className="text-center p-8 bg-white bg-opacity-50 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
            <div className="text-4xl mb-4">🌹</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">浪漫氛围</h3>
            <p className="text-gray-600">
              精心设计的浪漫界面，营造温馨甜蜜的使用体验，让规划约会本身就充满仪式感
            </p>
          </div>
          
          <div className="text-center p-8 bg-white bg-opacity-50 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">随时随地</h3>
            <p className="text-gray-600">
              支持PWA技术，可安装到手机桌面，离线也能查看约会计划，随时随地管理您的浪漫时光
            </p>
          </div>
          
          <div className="text-center p-8 bg-white bg-opacity-50 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
            <div className="text-4xl mb-4">💕</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">个性定制</h3>
            <p className="text-gray-600">
              根据你们的喜好和预算，量身定制专属约会计划，每一次约会都是独一无二的体验
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white bg-opacity-40 backdrop-blur-sm rounded-3xl my-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">已经帮助无数情侣</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-pink-600 mb-2">1000+</div>
            <div className="text-gray-600">约会计划</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-pink-600 mb-2">500+</div>
            <div className="text-gray-600">幸福情侣</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-pink-600 mb-2">50+</div>
            <div className="text-gray-600">约会场所</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-pink-600 mb-2">99%</div>
            <div className="text-gray-600">满意度</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20">
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-3xl p-12 text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            开启你们的浪漫旅程 ✨
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            现在就开始规划下一次约会吧，让每一个瞬间都值得珍藏
          </p>
          
          <Link
            to="/register"
            className="inline-block bg-white text-pink-600 px-10 py-4 rounded-lg text-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            💕 免费注册，立即开始
          </Link>
        </div>
      </section>
    </div>
  )
}

export default SimpleHome
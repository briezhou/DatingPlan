import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3003;

// 中间件
app.use(cors());
app.use(express.json());

// 基础路由
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'success',
    message: 'Dating Plan API is running',
    timestamp: new Date().toISOString()
  });
});

// 约会计划路由
app.get('/api/plans', (req, res) => {
  // 临时数据，后续会连接Firebase
  res.json({
    plans: [
      {
        id: '1',
        title: '浪漫晚餐',
        description: '精心准备的烛光晚餐',
        category: 'dining',
        duration: 120,
        budget: 200,
        location: '市中心',
        romantic_level: 5
      }
    ]
  });
});

// 用户偏好路由
app.get('/api/preferences/:userId', (req, res) => {
  const { userId } = req.params;
  res.json({
    userId,
    preferences: {
      budget_range: [100, 500],
      preferred_categories: ['dining', 'outdoor', 'cultural'],
      location_preference: 'city_center'
    }
  });
});

// 创建约会计划
app.post('/api/plans', (req, res) => {
  const { title, description, category, budget, location } = req.body;
  
  const newPlan = {
    id: Date.now().toString(),
    title,
    description,
    category,
    budget,
    location,
    created_at: new Date().toISOString()
  };
  
  res.status(201).json({
    status: 'success',
    plan: newPlan
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { error: err.message })
  });
});

// 404 处理
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'API endpoint not found'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Dating Plan API running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
});
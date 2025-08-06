# 🚀 约会计划应用 - 快速启动指南

## 当前状态
✅ Firebase已配置完成  
✅ 项目依赖已安装  
✅ 准备就绪，可以运行！

## 🎯 运行步骤

### 方法1：自动启动（推荐）
```bash
./start.sh
```

### 方法2：手动启动
```bash
# 步骤1：启动前端（会自动选择可用端口）
npm run dev

# 步骤2：新开终端，启动后端API
npm run server
```

### 方法3：后台运行
```bash
npm run dev & npm run server &
```

## 📱 访问地址

启动成功后访问：

- **🎨 前端界面**: http://localhost:3001 （或显示的实际端口）
- **🔧 后端API**: http://localhost:3002
- **🩺 API健康检查**: http://localhost:3002/api/health

## 🧪 测试功能

1. **注册账户** - 测试Firebase认证
2. **登录系统** - 验证用户管理  
3. **创建约会计划** - 测试Firestore数据库
4. **浏览仪表板** - 查看个人计划
5. **更新个人偏好** - 测试数据更新

## 🔍 故障排除

### 端口冲突
如果端口被占用，Vite会自动选择其他端口

### Firebase连接
确保 `.env` 文件包含正确的Firebase配置

### 依赖问题
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📞 获取帮助

- 查看浏览器控制台错误信息
- 检查终端的错误输出
- 确认Firebase项目配置正确

---
💕 **准备好体验浪漫的约会规划了吗？**
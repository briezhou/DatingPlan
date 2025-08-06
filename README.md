# 💕 约会计划应用

一个温馨浪漫的情侣约会规划应用，帮助您策划完美的约会时光。

## ✨ 功能特点

- 🌹 浪漫的用户界面设计
- 📱 PWA 支持，可安装到手机桌面
- 🔐 Firebase 身份验证
- 💾 Firestore 数据存储
- 🎨 响应式设计，支持各种设备
- ⚡ 快速的 Vite 开发环境

## 🚀 技术栈

- **前端**: React 18 + TypeScript + Tailwind CSS
- **后端**: Node.js + Express
- **数据库**: Firebase Firestore
- **认证**: Firebase Auth
- **构建工具**: Vite
- **部署**: Vercel (前端) + Firebase Functions (后端)

## 📦 安装与运行

### 环境要求

- Node.js 18+
- npm 或 yarn

### 快速开始

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd DatingPlan
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   ```bash
   cp .env.example .env
   ```
   编辑 `.env` 文件，填入您的 Firebase 配置信息。

4. **启动开发服务器**
   ```bash
   # 启动前端开发服务器 (端口 3000)
   npm run dev
   
   # 启动后端 API 服务器 (端口 3001)
   npm run server
   ```

5. **构建生产版本**
   ```bash
   npm run build
   ```

## 🗂️ 项目结构

```
DatingPlan/
├── public/                 # 静态资源
│   ├── icons/             # PWA 图标
│   ├── manifest.json      # PWA 配置
│   └── sw.js             # Service Worker
├── server/                # 后端 API
│   └── index.js          # Express 服务器
├── src/                   # 前端源码
│   ├── components/        # React 组件
│   ├── pages/            # 页面组件
│   ├── services/         # 服务层
│   ├── firebase/         # Firebase 配置
│   ├── types/            # TypeScript 类型定义
│   ├── utils/            # 工具函数
│   ├── App.tsx           # 主应用组件
│   └── main.tsx          # 应用入口
├── package.json          # 项目配置
└── vite.config.ts        # Vite 配置
```

## 🔧 开发指南

### Firebase 配置

1. 在 [Firebase Console](https://console.firebase.google.com/) 创建项目
2. 启用 Authentication 和 Firestore 服务
3. 将配置信息填入 `.env` 文件

### 可用脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览构建结果
- `npm run lint` - 运行 ESLint 检查
- `npm run server` - 启动后端服务器

## 📱 PWA 功能

应用支持 PWA (Progressive Web App) 功能：

- ✅ 离线访问
- ✅ 可安装到设备
- ✅ 推送通知 (计划中)
- ✅ 后台同步 (计划中)

## 🎨 UI 设计

应用采用温馨浪漫的设计风格：

- **主色调**: 浪漫粉色系 (#e54d4d)
- **辅助色**: 温暖金色 (#ffc947) 和柔和紫色 (#ab8dff)
- **字体**: Inter 字体家族
- **动效**: 心跳动画、渐变效果等

## 🚀 部署

### Vercel 部署 (推荐)

1. 将代码推送到 GitHub
2. 在 Vercel 控制台导入项目
3. 配置环境变量
4. 自动部署完成

### Firebase Hosting

1. 安装 Firebase CLI: `npm install -g firebase-tools`
2. 登录: `firebase login`
3. 初始化: `firebase init hosting`
4. 构建: `npm run build`
5. 部署: `firebase deploy`

## 📄 许可证

本项目采用 MIT 许可证。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

💕 用心制作，只为更美好的约会时光
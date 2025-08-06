#!/bin/bash

# 约会计划应用启动脚本
echo "🚀 启动约会计划应用..."

# 检查是否安装了依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
fi

# 检查环境变量文件
if [ ! -f ".env" ]; then
    echo "📝 复制环境变量文件..."
    cp .env.example .env
    echo "⚠️  请编辑 .env 文件，填入您的 Firebase 配置"
fi

# 启动开发服务器
echo "🌟 启动前端开发服务器 (http://localhost:3000)..."
npm run dev &

# 启动后端服务器
echo "🔧 启动后端API服务器 (http://localhost:3001)..."
npm run server &

echo "✨ 应用启动完成！"
echo "📱 前端地址: http://localhost:3000"
echo "🔌 后端地址: http://localhost:3001"
echo ""
echo "💡 提示："
echo "- 首次使用请先配置 Firebase 项目"
echo "- 编辑 .env 文件填入真实的 Firebase 配置"
echo "- 按 Ctrl+C 停止服务器"

# 等待用户输入
wait
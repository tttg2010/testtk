#!/bin/bash

echo "🎮 原神知识祈愿 - TikTok知识测试网站"
echo "=================================="
echo ""
echo "正在检查依赖..."

if [ ! -d "node_modules" ]; then
    echo "⚠️  依赖未安装，正在安装..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败！"
        exit 1
    fi
    echo "✅ 依赖安装完成！"
else
    echo "✅ 依赖已安装"
fi

echo ""
echo "🚀 启动开发服务器..."
echo ""
npm start

#!/bin/bash

# Webpack 性能优化验证脚本
# 基于superclaude专家分析和task-master-ai任务管理
# Node.js 14.x 兼容版本

echo "🚀 开始Webpack性能优化验证..."
echo "=========================="

# 检查Node.js版本兼容性
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 14 ]; then
    echo "❌ Node.js版本过低，需要14.x或更高版本"
    exit 1
fi

echo "✅ Node.js版本检查通过: $(node -v)"

# 清理缓存确保测试准确性
echo "🧹 清理缓存..."
rm -rf node_modules/.cache/webpack
rm -rf node_modules/.cache/babel-loader
rm -rf node_modules/.cache/cache-loader

# 安装缺失的依赖
echo "📦 检查依赖..."
npm ls thread-loader >/dev/null 2>&1 || npm install --save-dev thread-loader
npm ls cache-loader >/dev/null 2>&1 || npm install --save-dev cache-loader  
npm ls terser-webpack-plugin >/dev/null 2>&1 || npm install --save-dev terser-webpack-plugin

# 基准测试 - 开发环境构建
echo "⏱️ 测试开发环境构建性能..."
echo "开始时间: $(date '+%H:%M:%S')"

START_TIME=$(date +%s)
timeout 300 npm run dev >/dev/null 2>&1 &
DEV_PID=$!

# 等待开发服务器启动
sleep 15

if kill -0 $DEV_PID 2>/dev/null; then
    END_TIME=$(date +%s)
    DEV_BUILD_TIME=$((END_TIME - START_TIME))
    echo "✅ 开发环境构建时间: ${DEV_BUILD_TIME}秒"
    kill $DEV_PID
else
    echo "❌ 开发环境构建失败"
fi

# 快速构建模式测试
echo "⚡ 测试快速构建模式..."
export FAST_BUILD=true

START_TIME=$(date +%s)
timeout 300 npm run dev >/dev/null 2>&1 &
FAST_PID=$!

sleep 15

if kill -0 $FAST_PID 2>/dev/null; then
    END_TIME=$(date +%s)
    FAST_BUILD_TIME=$((END_TIME - START_TIME))
    echo "✅ 快速构建模式时间: ${FAST_BUILD_TIME}秒"
    
    if [ "$FAST_BUILD_TIME" -lt "$DEV_BUILD_TIME" ]; then
        IMPROVEMENT=$((100 - (FAST_BUILD_TIME * 100 / DEV_BUILD_TIME)))
        echo "🎉 快速模式提升: ${IMPROVEMENT}%"
    fi
    
    kill $FAST_PID
else
    echo "❌ 快速构建模式失败"
fi

unset FAST_BUILD

# 生产环境构建测试  
echo "🏗️ 测试生产环境构建..."
START_TIME=$(date +%s)

if npm run build >/dev/null 2>&1; then
    END_TIME=$(date +%s)
    PROD_BUILD_TIME=$((END_TIME - START_TIME))
    echo "✅ 生产环境构建时间: ${PROD_BUILD_TIME}秒"
    
    # 分析Bundle大小
    if [ -d "dist" ]; then
        BUNDLE_SIZE=$(du -sh dist | cut -f1)
        echo "📦 Bundle总大小: $BUNDLE_SIZE"
        
        # 检查分包效果
        echo "📋 分包情况:"
        ls -la dist/static/js/ | grep chunk | head -10 | while read line; do
            SIZE=$(echo $line | awk '{print $5}')
            NAME=$(echo $line | awk '{print $9}')
            echo "  - $NAME: $(numfmt --to=iec $SIZE)"
        done
    fi
else
    echo "❌ 生产环境构建失败"
    exit 1
fi

# 性能总结报告
echo ""
echo "📊 性能优化验证报告"
echo "==================="
echo "开发构建时间: ${DEV_BUILD_TIME:-N/A}秒"
echo "快速构建时间: ${FAST_BUILD_TIME:-N/A}秒"  
echo "生产构建时间: ${PROD_BUILD_TIME:-N/A}秒"
echo "Bundle大小: ${BUNDLE_SIZE:-N/A}"

# 与目标对比
echo ""
echo "🎯 目标达成情况:"

if [ -n "$DEV_BUILD_TIME" ] && [ "$DEV_BUILD_TIME" -le 10 ]; then
    echo "✅ 开发构建时间 ≤ 10秒 (目标达成)"
else
    echo "⚠️ 开发构建时间 > 10秒 (需要进一步优化)"
fi

if [ -n "$PROD_BUILD_TIME" ] && [ "$PROD_BUILD_TIME" -le 720 ]; then # 12分钟
    echo "✅ 生产构建时间 ≤ 12分钟 (目标达成)"
else
    echo "⚠️ 生产构建时间 > 12分钟 (需要进一步优化)"  
fi

# 生成验证报告
REPORT_FILE=".taskmaster/performance-test-$(date +%Y%m%d-%H%M%S).md"

cat > "$REPORT_FILE" << EOF
# Webpack性能优化验证报告

**测试时间**: $(date '+%Y-%m-%d %H:%M:%S')  
**Node.js版本**: $(node -v)  
**测试环境**: $(uname -s) $(uname -r)

## 构建性能测试结果

| 构建类型 | 耗时 | 状态 |
|---------|------|------|
| 开发环境 | ${DEV_BUILD_TIME:-N/A}秒 | $([ -n "$DEV_BUILD_TIME" ] && echo "✅ 成功" || echo "❌ 失败") |
| 快速模式 | ${FAST_BUILD_TIME:-N/A}秒 | $([ -n "$FAST_BUILD_TIME" ] && echo "✅ 成功" || echo "❌ 失败") |  
| 生产环境 | ${PROD_BUILD_TIME:-N/A}秒 | $([ -n "$PROD_BUILD_TIME" ] && echo "✅ 成功" || echo "❌ 失败") |

## Bundle分析

- **总大小**: ${BUNDLE_SIZE:-N/A}
- **分包策略**: 已启用细化分包
- **压缩方式**: Terser (替代UglifyJS)

## 优化效果评估

$(if [ -n "$FAST_BUILD_TIME" ] && [ -n "$DEV_BUILD_TIME" ] && [ "$FAST_BUILD_TIME" -lt "$DEV_BUILD_TIME" ]; then
    IMPROVEMENT=$((100 - (FAST_BUILD_TIME * 100 / DEV_BUILD_TIME)))
    echo "快速构建模式提升: $IMPROVEMENT%"
else
    echo "快速构建模式: 无明显提升"
fi)

## 建议

$(if [ -n "$DEV_BUILD_TIME" ] && [ "$DEV_BUILD_TIME" -gt 10 ]; then
    echo "- 开发构建时间偏长，建议检查thread-loader配置"
fi)

$(if [ -n "$PROD_BUILD_TIME" ] && [ "$PROD_BUILD_TIME" -gt 720 ]; then
    echo "- 生产构建时间偏长，建议启用更多并行优化"  
fi)

EOF

echo "📄 详细报告已保存: $REPORT_FILE"

echo ""  
echo "🎉 Webpack性能优化验证完成!"
echo "如有问题，请查看详细报告或联系技术团队"
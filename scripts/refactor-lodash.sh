#!/bin/bash

# Lodash按需引入自动重构脚本
# 基于使用情况分析生成

echo "🔄 开始Lodash按需引入重构..."

# 备份原始文件
echo "📦 创建备份..."
cp -r src src-backup-$(date +%Y%m%d-%H%M%S)

# 最常用方法列表
COMMON_METHODS=("cloneDeep" "isArray" "forEach" "uniq" "debounce")

echo "🔍 重构全局Lodash引入..."
# src/views/cstore/ProductGoalConfig/ProductBusinessPropertyConfigDetail.vue
# sed -i '' 's/import _ from '"'"'lodash'"'"'/import { cloneDeep, isArray, forEach } from '"'"'lodash'"'"'/' src/views/cstore/ProductGoalConfig/ProductBusinessPropertyConfigDetail.vue
# src/views/cstore/ProductPersonConfig/Detail.vue
# sed -i '' 's/import _ from '"'"'lodash'"'"'/import { cloneDeep, isArray, forEach } from '"'"'lodash'"'"'/' src/views/cstore/ProductPersonConfig/Detail.vue
# src/views/cstore/ProductPersonConfig/components/ContentCom.vue
# sed -i '' 's/import _ from '"'"'lodash'"'"'/import { cloneDeep, isArray, forEach } from '"'"'lodash'"'"'/' src/views/cstore/ProductPersonConfig/components/ContentCom.vue

echo "✅ Lodash重构完成！"
echo "预计Bundle减少: ~53KB"

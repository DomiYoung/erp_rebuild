# 使用指南

## 🚀 快速开始

### 环境准备

```bash
# 1. 验证基础环境
$ node --version    # 需要 Node 14+
$ npm --version     # 需要 npm 6+
$ claude --version  # 需要 Claude Code CLI

# 2. 验证项目环境
$ npm list vue      # 确认 Vue 2.5.17
$ ls .claude/commands/  # 确认Domi指令存在

# 3. 测试系统可用性
$ /domi:dev --version
🚀 CCPM + SuperClaude + Domi Dev v6.0.0
真正执行: 项目管理 + 增强执行 + 质量保证
```

### 第一次使用

```bash
# 简单功能开发测试
$ /domi:dev "创建一个用户信息展示组件"

# 预期输出:
🧠 智能分析: type=ui, complexity=low, expert=design
📋 阶段1: 跳过CCPM阶段 (简单任务)
🧠 阶段2: SuperClaude专业实现...
  🎨 检测到UI开发需求，先执行设计阶段
  🚀 执行SuperClaude设计: /sc:design --type component --framework vue2
  ✅ SuperClaude设计阶段完成
  🚀 执行SuperClaude实现: /sc:implement --framework vue --safe --with-tests  
  ✅ SuperClaude实现完成
⭐ 阶段3: Domi质量保证检查...
  ✅ Vue 2.5兼容性检查通过
  ✅ ESLint代码质量检查通过
🎉 集成开发流程完成！
```

## 📚 三大指令详细使用

### 🚀 /domi:dev - 智能开发

#### 基础用法

```bash
# 简单组件开发
$ /domi:dev "实现商品列表展示组件"

# 复杂系统开发  
$ /domi:dev "搭建完整的用户权限管理系统"

# 功能模块开发
$ /domi:dev "实现订单管理页面，包含增删改查功能"
```

#### 高级用法

```bash
# 带特定技术要求
$ /domi:dev "使用Element UI实现响应式的数据表格组件"

# 带性能要求
$ /domi:dev "开发高性能的虚拟滚动列表组件"

# 带集成要求  
$ /domi:dev "创建与后端API集成的用户管理模块"
```

#### 执行流程解析

```mermaid
flowchart TD
    A["用户输入需求"] --> B[智能意图分析]
    B --> C{复杂度判断}
    
    C -->|简单| D[直接实现]
    C -->|中等| E[CCPM任务跟踪]  
    C -->|复杂| F[CCPM完整项目]
    
    D --> G[SuperClaude执行]
    E --> H["/pm:issue-new"] --> G
    F --> I["/pm:prd-new"] --> J["/pm:issue-analyze"] --> G
    
    G --> K{任务类型}
    K -->|UI| L[设计+实现]
    K -->|系统| M[架构+实现]
    K -->|其他| N[直接实现]
    
    L --> O[Domi质量检查]
    M --> O
    N --> O
    
    O --> P[完整交付]
```

### 🚨 /domi:fix - 智能修复

#### 基础用法

```bash
# 简单Bug修复
$ /domi:fix "登录页面白屏问题"

# 复杂系统问题
$ /domi:fix "用户权限检查逻辑异常，部分用户无法访问应有权限"

# 性能问题修复
$ /domi:fix "页面加载缓慢，首屏渲染超过5秒"
```

#### 上下文增强技巧

```bash
# 提供错误信息
$ /domi:fix "TypeError: Cannot read property 'name' of undefined in UserProfile.vue line 45"

# 提供复现步骤
$ /domi:fix "点击保存按钮后页面卡死，控制台显示Vue渲染错误"

# 提供环境信息
$ /domi:fix "在Chrome浏览器下角色权限切换异常，但Firefox正常"
```

#### 智能上下文收集

```javascript
// Domi自动收集的上下文信息
const AutoCollectedContext = {
  errorInformation: {
    stackTrace: "自动提取错误堆栈",
    errorPatterns: ["TypeError", "ReferenceError", "Vue warning"],
    frequency: "错误发生频率分析"
  },
  
  codeContext: {
    relatedFiles: ["最近修改的相关文件"],
    gitChanges: ["最近7天的代码变更"],
    dependencies: ["依赖版本变更检查"]
  },
  
  environmentContext: {
    nodeVersion: "Node.js版本",
    vueVersion: "Vue版本信息", 
    browserInfo: "浏览器兼容性",
    buildInfo: "构建环境信息"
  }
}
```

### ⚡ /domi:optimize - 智能优化

#### 基础用法

```bash
# 整体性能优化
$ /domi:optimize "优化应用整体性能"

# 特定指标优化
$ /domi:optimize "优化首页加载速度，目标控制在2秒内"

# 特定功能优化
$ /domi:optimize "优化用户列表页面的渲染性能"
```

#### 高级优化场景

```bash
# 包体积优化
$ /domi:optimize "应用打包后体积过大，需要减小bundle size"

# 渲染性能优化  
$ /domi:optimize "大数据表格渲染卡顿，需要优化滚动性能"

# 内存优化
$ /domi:optimize "长时间使用后出现内存泄漏，需要优化内存管理"
```

#### 性能监控集成

```javascript
// 性能优化后的自动监控
const OptimizationMonitoring = {
  beforeOptimization: {
    lighthouse_score: 72,
    first_contentful_paint: "2.1s",
    largest_contentful_paint: "3.8s", 
    bundle_size: "890KB"
  },
  
  afterOptimization: {
    lighthouse_score: 89,  // +17分
    first_contentful_paint: "1.4s",  // -0.7s
    largest_contentful_paint: "2.2s", // -1.6s
    bundle_size: "456KB"   // -434KB
  },
  
  improvements: {
    performanceGain: "23.6%",
    loadTimeReduction: "42.1%",
    bundleSizeReduction: "48.8%"
  }
}
```

## 🎯 最佳实践

### 任务描述最佳实践

#### ✅ 好的描述示例

```bash
# 清晰的功能需求
$ /domi:dev "实现用户权限管理页面，包含角色分配、权限配置和用户列表功能"

# 具体的技术要求
$ /domi:dev "使用Element UI的Table组件创建可编辑的数据表格"

# 明确的优化目标  
$ /domi:optimize "优化商品列表页面，目标Lighthouse得分达到90分以上"

# 详细的问题描述
$ /domi:fix "用户登录后跳转到权限管理页面时出现白屏，浏览器控制台显示Vue组件渲染错误"
```

#### ❌ 避免的描述方式

```bash
# 过于简单
$ /domi:dev "做个页面"

# 过于模糊
$ /domi:fix "有个bug"  

# 缺乏上下文
$ /domi:optimize "太慢了"
```

### 工作流程最佳实践

#### 1. 开发新功能流程

```bash
# Step 1: 需求分析和开发
$ /domi:dev "实现用户管理模块"

# Step 2: 功能测试
$ npm run serve
# 在浏览器中测试新功能

# Step 3: 性能验证 (可选)
$ /domi:optimize "验证用户管理模块性能"

# Step 4: 提交代码
$ git add .
$ git commit -m "feat: 实现用户管理模块"
```

#### 2. Bug修复流程

```bash
# Step 1: 问题诊断和修复
$ /domi:fix "用户权限检查逻辑异常"

# Step 2: 回归测试
$ npm run test  # 如果有测试用例

# Step 3: 手动验证
# 验证修复效果和边界情况

# Step 4: 提交修复
$ git add .  
$ git commit -m "fix: 修复用户权限检查逻辑异常"
```

#### 3. 性能优化流程

```bash
# Step 1: 基准测试
$ /domi:optimize "建立当前性能基准"

# Step 2: 针对性优化
$ /domi:optimize "优化首页加载性能" 

# Step 3: 效果验证
# 对比优化前后的性能指标

# Step 4: 部署验证
# 在测试环境验证优化效果
```

## 🔧 高级配置

### 自定义质量标准

```javascript
// .claude/commands/domi/config/custom-standards.js
module.exports = {
  // 项目特定的质量要求
  projectStandards: {
    vue_version: "2.5.17",
    node_version: "14.x",
    browser_support: ["Chrome 70+", "Firefox 60+", "Safari 12+"],
    
    performance_targets: {
      lighthouse_score: 85,
      first_contentful_paint: 2000,  // 2s
      largest_contentful_paint: 3000, // 3s
      cumulative_layout_shift: 0.15
    },
    
    code_quality: {
      eslint_score: 85,
      test_coverage: 80,
      complexity_limit: 10
    }
  },
  
  // 团队编码规范
  codingStandards: {
    naming_convention: "camelCase",
    component_naming: "PascalCase", 
    file_naming: "kebab-case",
    max_file_lines: 300,
    max_function_lines: 50
  }
}
```

### 性能预算配置

```yaml
# .claude/commands/domi/config/performance-budget.yml
performance_budget:
  # 核心指标预算
  core_metrics:
    lighthouse_score:
      target: 90
      warning: 80
      error: 70
      
    bundle_size:
      target: "500KB"
      warning: "750KB" 
      error: "1MB"
      
    build_time:
      target: 120  # 秒
      warning: 180
      error: 300
      
  # Web Vitals预算
  web_vitals:
    first_contentful_paint:
      target: "1.5s"
      warning: "2.0s"
      error: "3.0s"
      
    largest_contentful_paint:  
      target: "2.0s"
      warning: "3.0s"
      error: "4.0s"
      
    cumulative_layout_shift:
      target: 0.1
      warning: 0.15
      error: 0.25
      
  # 自动优化建议
  auto_recommendations: true
  
  # CI/CD集成
  ci_integration:
    block_on_error: true
    notify_on_warning: true
    generate_report: true
```

### 团队协作配置

```json
{
  "team_settings": {
    "knowledge_sharing": {
      "auto_save_solutions": true,
      "knowledge_base_path": "./team-knowledge/",
      "solution_retention": "1年"
    },
    
    "notification_settings": {
      "quality_alerts": true,
      "performance_regressions": true,
      "optimization_opportunities": false
    },
    
    "reporting": {
      "daily_quality_report": true,
      "weekly_performance_summary": true,
      "monthly_trend_analysis": true
    }
  }
}
```

## 🚨 故障排除

### 常见问题

#### 1. Claude CLI连接问题

```bash
# 问题: "Claude Code CLI 未安装或不在PATH中"
# 解决方案:
$ which claude  # 检查Claude CLI是否安装
$ claude --version  # 验证版本

# 如果未安装，参考Claude Code官方文档安装
```

#### 2. Vue兼容性检查失败

```bash
# 问题: "发现Vue 3兼容性问题"
# 解决方案:
$ /domi:fix "Vue 2.5兼容性修复"

# 手动检查常见问题:
# - 移除 ref(), reactive() 等Vue 3 API
# - 替换 <script setup> 为传统语法
# - 避免使用可选链操作符
```

#### 3. 性能监控失败

```bash  
# 问题: "Lighthouse审计失败"
# 解决方案:
# 1. 确保开发服务器运行
$ npm run serve

# 2. 检查端口是否正确
$ curl http://localhost:8080

# 3. 手动运行Lighthouse测试
$ npx lighthouse http://localhost:8080 --view
```

#### 4. 质量检查超时

```bash
# 问题: "ESLint检查超时"
# 解决方案:
# 1. 针对特定文件运行
$ npx eslint src/views/specific-file.vue --fix

# 2. 分批处理大项目
$ find src -name "*.vue" | head -10 | xargs npx eslint
```

### 调试模式

```bash
# 启用调试模式查看详细执行过程
$ DEBUG=1 /domi:dev "实现用户管理功能"

# 输出详细日志到文件
$ /domi:dev "实现用户管理功能" > debug.log 2>&1

# 查看临时文件了解执行过程
$ ls /tmp/domi_*
$ ls /tmp/ccpm_*  
$ ls /tmp/sc_*
```

## 📊 监控和报告

### 质量报告查看

```bash
# 查看最新质量报告
$ cat domi-quality-report.md

# 查看性能趋势  
$ cat performance-metrics.csv

# 查看优化建议
$ cat performance-compliance-report.md
```

### 历史数据分析

```bash
# 查看性能趋势（最近30天）
$ tail -30 performance-metrics.csv

# 分析性能改善情况  
$ grep "lighthouse_score" performance-metrics.csv | tail -10

# 查看知识库积累
$ ls -la fix-knowledge-base.md
```

---

**下一步**: 查看 [推广素材](./08-promotion.md) 获取完整的宣传文档。
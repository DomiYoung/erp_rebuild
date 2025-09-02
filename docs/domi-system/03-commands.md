# 三大核心指令深度解析

## 🚀 /domi:dev - 智能开发指令

### 📋 功能概述
全流程智能开发助手，从需求分析到代码交付的一体化解决方案。

### 🧠 核心算法流程

```mermaid
graph TD
    A[用户需求] --> B[智能意图分析]
    B --> C{复杂度评估}
    
    C -->|HIGH| D[CCPM完整项目管理]
    C -->|MEDIUM| E[CCPM任务跟踪]  
    C -->|LOW| F[直接进入实现]
    
    D --> G[/pm:prd-new 项目创建]
    D --> H[/pm:issue-analyze 详细分析]
    E --> I[/pm:issue-new 任务创建]
    
    G --> J[SuperClaude专业实现]
    H --> J
    I --> J
    F --> J
    
    J --> K{任务类型判断}
    K -->|UI| L[/sc:design 设计阶段]
    K -->|系统| M[/sc:architect 架构设计]
    K -->|其他| N[/sc:implement 直接实现]
    
    L --> O[/sc:implement 实现阶段]
    M --> O
    N --> O
    
    O --> P[Domi质量检查]
    P --> Q[Vue 2.5兼容性验证]
    P --> R[ESLint代码质量检查]
    P --> S[性能基础验证]
    
    Q --> T[生成质量报告]
    R --> T
    S --> T
    T --> U[完整交付]
```

### 🎯 智能特性

#### 1. 任务类型识别
```javascript
// UI开发任务
Input: "/domi:dev 实现用户权限管理页面"
Analysis: {
  type: 'ui',
  complexity: 'medium', 
  expert: 'design',
  workflow: ['设计阶段', '实现阶段', '质量验证']
}

// 系统架构任务  
Input: "/domi:dev 搭建完整的订单管理系统"
Analysis: {
  type: 'system',
  complexity: 'high',
  expert: 'architect', 
  workflow: ['CCPM规划', '架构设计', '分步实现', '系统验证']
}
```

#### 2. 上下文增强
```javascript
function enhanceWithContext(request, analysis) {
  // 加载项目上下文
  const projectContext = {
    techStack: 'Vue 2.5.17 + Element UI',
    codeStandards: loadDomiStandards(),
    relatedCode: findRelatedComponents(request)
  }
  
  // 加载CCPM分析结果
  const ccmpContext = loadCCMPAnalysis()
  
  // 构建增强提示词
  return buildEnhancedPrompt(request, projectContext, ccmpContext)
}
```

### 📊 执行示例

```bash
$ /domi:dev "实现角色权限管理系统"

🧠 智能分析: type=ui, complexity=medium, expert=design
📋 阶段1: CCMP项目管理分析...
  🚀 执行CCMP指令: /pm:issue-new "实现角色权限管理系统"
  ✅ CCPM Issue创建完成

🧠 阶段2: SuperClaude专业实现...  
  🎨 检测到UI开发需求，先执行设计阶段
  🚀 执行SuperClaude设计: /sc:design --type component --framework vue2
  ✅ SuperClaude设计阶段完成
  
  🚀 启动SuperClaude专业实现...
  🚀 执行SuperClaude实现: /sc:implement --framework vue --safe --with-tests
  ✅ SuperClaude实现完成

⭐ 阶段3: Domi质量保证检查...
  ✅ Vue 2.5兼容性检查通过
  ✅ ESLint代码质量检查通过
  📊 质量报告已生成

🎉 集成开发流程完成！
```

---

## 🚨 /domi:fix - 智能修复指令

### 📋 功能概述
AI驱动的问题诊断和修复系统，集成智能上下文收集、根本原因分析(RCA)、知识库沉淀。

### 🧠 智能上下文收集系统

#### 多维度上下文分析
```javascript
const ContextCollectionSystem = {
  // 1. 错误信息提取
  errorAnalysis: {
    patterns: ['Error:', 'Exception:', 'TypeError', 'ReferenceError'],
    stackTrace: extractStackTrace(bugDescription),
    errorFrequency: analyzeErrorFrequency()
  },
  
  // 2. 相关文件分析  
  fileAnalysis: {
    mentionedFiles: extractFileReferences(bugDescription),
    recentChanges: getRecentChanges(),
    relatedComponents: findRelatedComponents()
  },
  
  // 3. 代码变更追踪
  changeAnalysis: {
    recentCommits: getRecentCommits('7 days'),
    relatedBugFixes: findRelatedBugFixes(),
    codepatterns: analyzeCodePatterns()
  },
  
  // 4. 环境信息收集
  environmentAnalysis: {
    nodeVersion: process.version,
    vueVersion: getVueVersion(),  
    dependencies: analyzeDependencies(),
    browserInfo: getBrowserInfo()
  }
}
```

#### RCA根本原因分析

```javascript
const RCAAnalysis = {
  // 问题分类
  problemCategory: classifyProblem(bugDescription),
  
  // 根本原因假设
  rootCauseHypotheses: [
    {
      hypothesis: "Vue 2.5兼容性问题",
      confidence: 0.8,
      evidence: ["使用了Vue 3语法", "组件渲染异常"]
    },
    {
      hypothesis: "依赖版本冲突", 
      confidence: 0.6,
      evidence: ["最近升级了依赖", "功能突然失效"]
    }
  ],
  
  // 影响范围评估
  impactAssessment: {
    severity: 'HIGH',
    affectedComponents: ['UserManagement', 'RoleDetail'],
    userImpact: '登录功能完全不可用'
  }
}
```

### 🔧 修复执行流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant D as Domi引擎
    participant C as 上下文收集
    participant R as RCA分析
    participant S as SuperClaude
    participant K as 知识库
    
    U->>D: Bug描述
    D->>C: 智能上下文收集
    C-->>D: 多维度上下文数据
    
    D->>R: 生成RCA模板
    R-->>D: 根本原因分析
    
    D->>S: claude --print "/sc:troubleshoot"
    S-->>D: 专业修复方案
    
    D->>D: 执行修复验证
    D->>K: 保存修复知识
    K-->>D: 知识库更新确认
    
    D-->>U: 修复完成+知识沉淀
```

### 📚 知识管理系统

```javascript
const KnowledgeManagement = {
  // 知识结构化存储
  saveFixKnowledge: (bugDesc, rcaResult, solution) => {
    const knowledge = {
      id: generateId(),
      timestamp: Date.now(),
      category: classifyBug(bugDesc),
      
      // 问题信息
      problem: {
        description: bugDesc,
        rootCause: rcaResult.rootCause,
        triggerConditions: rcaResult.triggers
      },
      
      // 解决方案
      solution: {
        approach: solution.approach,
        codeChanges: solution.changes,
        preventiveMeasures: solution.prevention
      },
      
      // 元数据
      metadata: {
        complexity: assessComplexity(bugDesc),
        timeToResolve: solution.duration,
        effectiveness: solution.effectiveness
      }
    }
    
    return appendToKnowledgeBase(knowledge)
  }
}
```

---

## ⚡ /domi:optimize - 智能优化指令

### 📋 功能概述
全方位性能优化系统，集成Lighthouse实时监控、智能问题检测、性能预算治理。

### 🏃‍♂️ Lighthouse集成监控

#### 实时性能审计
```javascript
const LighthouseIntegration = {
  // 性能审计执行
  runAudit: async (url = 'http://localhost:8080') => {
    const auditResult = await lighthouse(url, {
      onlyCategories: ['performance'],
      output: 'json',
      chromeFlags: ['--headless', '--no-sandbox'],
      throttlingMethod: 'simulate',
      emulatedFormFactor: 'desktop'
    })
    
    return parseWebVitals(auditResult)
  },
  
  // Web Vitals解析
  parseWebVitals: (report) => ({
    lighthouseScore: Math.round(report.categories.performance.score * 100),
    firstContentfulPaint: report.audits['first-contentful-paint'].displayValue,
    largestContentfulPaint: report.audits['largest-contentful-paint'].displayValue,
    cumulativeLayoutShift: report.audits['cumulative-layout-shift'].displayValue,
    timeToInteractive: report.audits['interactive'].displayValue,
    speedIndex: report.audits['speed-index'].displayValue
  })
}
```

#### 性能问题智能检测
```javascript
const PerformanceDetection = {
  // 静态代码分析
  staticAnalysis: {
    // Vue性能反模式检测
    detectVueAntiPatterns: () => {
      const issues = []
      
      // v-for + v-if 同时使用
      const vforVifFiles = findFiles('src', /v-for.*v-if|v-if.*v-for/)
      if (vforVifFiles.length > 0) {
        issues.push({
          type: 'vue-performance',
          severity: 'warning',
          description: 'v-for与v-if同时使用影响渲染性能',
          files: vforVifFiles,
          solution: '使用计算属性预先过滤数据'
        })
      }
      
      // 深度监听检测
      const deepWatchFiles = findFiles('src', /deep:\s*true|deep.*true/)
      if (deepWatchFiles.length > 0) {
        issues.push({
          type: 'vue-performance',
          severity: 'info', 
          description: '深度监听可能影响性能',
          files: deepWatchFiles,
          solution: '使用精确属性监听替代深度监听'
        })
      }
      
      return issues
    }
  }
}
```

### 📊 性能预算治理

#### 战略级预算配置
```json
{
  "performance_budget": {
    "web_vitals": {
      "first_contentful_paint": {
        "target": "1.8s",
        "warning": "2.5s", 
        "error": "3.0s"
      },
      "largest_contentful_paint": {
        "target": "2.5s",
        "warning": "3.5s",
        "error": "4.0s"
      },
      "cumulative_layout_shift": {
        "target": 0.1,
        "warning": 0.2,
        "error": 0.25
      }
    },
    
    "technical_metrics": {
      "lighthouse_score": {
        "target": 90,
        "warning": 75,
        "error": 50
      },
      "bundle_size": {
        "target": "500KB",
        "warning": "750KB", 
        "error": "1MB"
      },
      "build_time": {
        "target": 120,
        "warning": 180,
        "error": 300
      }
    }
  }
}
```

#### 性能数据记录系统
```javascript
const PerformanceTracking = {
  // 性能指标记录
  recordMetrics: (metrics) => {
    const record = {
      timestamp: Date.now(),
      gitHash: getGitHash(),
      lighthouse: metrics.lighthouse,
      webVitals: metrics.webVitals,
      buildMetrics: metrics.build,
      
      // 环境信息
      environment: {
        nodeVersion: process.version,
        buildTool: detectBuildTool(),
        optimizations: getOptimizationFlags()
      }
    }
    
    // 保存到CSV用于趋势分析
    appendToCSV('performance-metrics.csv', record)
    
    // 生成JSON用于仪表板
    updateTrendsJSON('performance-trends.json', record)
    
    return record
  },
  
  // 性能回归检测
  detectRegression: (currentMetrics, historicalData) => {
    const regressions = []
    
    // Lighthouse得分回归检测
    const scoreRegression = detectScoreRegression(
      currentMetrics.lighthouseScore, 
      historicalData.recentScores
    )
    
    if (scoreRegression.isRegression) {
      regressions.push({
        metric: 'lighthouse_score',
        current: currentMetrics.lighthouseScore,
        baseline: scoreRegression.baseline,
        decline: scoreRegression.decline,
        severity: scoreRegression.severity
      })
    }
    
    return regressions
  }
}
```

---

## 🔄 指令间协作机制

### 智能指令选择
```javascript
const CommandOrchestration = {
  // 自动选择最适合的指令
  selectOptimalCommand: (userInput) => {
    const intent = analyzeIntent(userInput)
    
    // 性能问题 → optimize
    if (intent.keywords.some(kw => ['慢', '卡', '性能', '优化'].includes(kw))) {
      return '/domi:optimize'
    }
    
    // Bug问题 → fix  
    if (intent.keywords.some(kw => ['bug', '错误', '问题', '修复'].includes(kw))) {
      return '/domi:fix'
    }
    
    // 开发需求 → dev
    return '/domi:dev'
  },
  
  // 指令链式调用
  chainCommands: (primaryCommand, context) => {
    const chains = {
      '/domi:dev': (ctx) => {
        const commands = [primaryCommand]
        
        // 如果是性能敏感功能，自动加入优化
        if (ctx.performanceCritical) {
          commands.push('/domi:optimize')
        }
        
        return commands
      },
      
      '/domi:fix': (ctx) => {
        const commands = [primaryCommand]
        
        // 如果修复后需要优化，自动链接
        if (ctx.performanceImpact) {
          commands.push('/domi:optimize')
        }
        
        return commands  
      }
    }
    
    return chains[primaryCommand]?.(context) || [primaryCommand]
  }
}
```

---

**下一步**: 查看 [调用关系图](./04-workflow.md) 了解工具间的自动化协作机制。
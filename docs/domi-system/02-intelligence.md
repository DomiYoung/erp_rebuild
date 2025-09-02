# 智能决策引擎

## 🧠 核心算法架构

Domi的智能决策引擎基于**多维度分析算法**，通过NLP关键词识别、复杂度评估矩阵、专家选择策略三个层次，实现精准的任务分类和执行路径选择。

## 🎯 意图识别算法

### 任务类型分类表

```javascript
const TaskClassification = {
  // 基于关键词的任务类型识别
  taskTypes: {
    'ui': {
      keywords: ['页面', '组件', 'UI', '界面', '设计', '前端', '显示', '样式'],
      expert: 'design',
      priority: 'visual'
    },
    'system': {
      keywords: ['系统', '架构', '模块', '整套', '完整', '全栈', '平台'],
      expert: 'architect', 
      priority: 'architecture'
    },
    'fix': {
      keywords: ['修复', 'bug', '解决', '调整', '错误', '问题', '异常'],
      expert: 'troubleshoot',
      priority: 'stability'
    },
    'optimize': {
      keywords: ['优化', '性能', '速度', '卡顿', '慢', '提升', '加速'],
      expert: 'optimize',
      priority: 'performance'
    },
    'refactor': {
      keywords: ['重构', 'refactor', '重新设计', '结构', '代码优化'],
      expert: 'refactor',
      priority: 'maintainability'
    },
    'test': {
      keywords: ['测试', 'test', '单元测试', '集成测试', '验证'],
      expert: 'test',
      priority: 'quality'
    }
  }
}
```

### 智能匹配算法

```javascript
function analyzeTaskIntent(userRequest) {
  const analysis = {
    taskType: 'unknown',
    complexity: 'low', 
    pmStrategy: 'skip',
    scExpert: 'implement',
    confidence: 0
  }
  
  // 1. 关键词权重计算
  let maxWeight = 0
  let bestMatch = null
  
  Object.entries(TaskClassification.taskTypes).forEach(([type, config]) => {
    const weight = config.keywords.reduce((sum, keyword) => {
      return sum + (userRequest.toLowerCase().includes(keyword) ? 1 : 0)
    }, 0)
    
    if (weight > maxWeight) {
      maxWeight = weight
      bestMatch = type
      analysis.confidence = weight / config.keywords.length
    }
  })
  
  analysis.taskType = bestMatch || 'feature'
  analysis.scExpert = TaskClassification.taskTypes[bestMatch]?.expert || 'implement'
  
  return analysis
}
```

## 📊 复杂度评估矩阵

### 三维评估体系

```
复杂度 = f(关键词权重, 功能范围, 技术难度)
```

| 维度 | LOW | MEDIUM | HIGH |
|------|-----|--------|------|
| **关键词权重** | 单一功能词 | 模块级词汇 | 系统级词汇 |
| **功能范围** | 单个组件 | 多个页面/组件 | 完整模块/系统 |  
| **技术难度** | 样式调整 | 逻辑实现 | 架构设计 |

### 复杂度判断逻辑

```javascript
function assessComplexity(userRequest) {
  const complexityIndicators = {
    HIGH: ['系统', '架构', '整套', '完整', '全栈', '大型', '平台', '核心'],
    MEDIUM: ['模块', '多个页面', '核心功能', '复杂', '管理', '流程'],
    LOW: ['单个', '简单', '调整', '修改', '样式', '显示']
  }
  
  for (const [level, keywords] of Object.entries(complexityIndicators)) {
    const matchCount = keywords.filter(keyword => 
      userRequest.toLowerCase().includes(keyword)
    ).length
    
    if (matchCount > 0) {
      return level
    }
  }
  
  // 默认复杂度判断
  const wordCount = userRequest.split(' ').length
  if (wordCount > 10) return 'MEDIUM'
  return 'LOW'
}
```

## 🎪 专家选择策略

### 专家能力矩阵

| 专家类型 | 适用场景 | 核心能力 | 输出物 |
|---------|---------|---------|--------|
| **architect** | 系统设计 | 架构规划、技术选型 | 系统设计文档 |
| **design** | UI开发 | 组件设计、用户体验 | 设计方案+代码 |
| **implement** | 功能实现 | 全栈开发、业务逻辑 | 完整功能代码 |
| **troubleshoot** | 问题诊断 | Bug分析、根因定位 | 修复方案+代码 |
| **optimize** | 性能优化 | 性能分析、优化策略 | 优化后代码 |
| **test** | 测试验证 | 测试设计、质量保证 | 测试用例+代码 |

### 专家选择算法

```javascript
function selectExpert(taskType, complexity, context) {
  const expertRules = {
    // 任务类型主导
    'ui': () => complexity === 'HIGH' ? 'architect' : 'design',
    'system': () => 'architect',
    'fix': () => 'troubleshoot', 
    'optimize': () => 'optimize',
    'test': () => 'test',
    'refactor': () => complexity === 'HIGH' ? 'architect' : 'refactor',
    
    // 默认策略
    'default': () => {
      switch(complexity) {
        case 'HIGH': return 'architect'
        case 'MEDIUM': return 'implement'  
        case 'LOW': return 'implement'
      }
    }
  }
  
  const rule = expertRules[taskType] || expertRules['default']
  return rule()
}
```

## 🔄 项目管理策略决策

### CCPM调用决策树

```
用户需求输入
    │
    ▼
复杂度评估
    │
    ├─ HIGH ────────► /pm:prd-new (创建完整项目)
    │                    │
    │                    ▼
    │               /pm:issue-analyze (详细分析)
    │
    ├─ MEDIUM ─────► /pm:issue-new (创建单一任务)
    │
    └─ LOW ────────► 跳过PM阶段 (直接实现)
```

### 决策逻辑实现

```javascript
function decidePMStrategy(complexity, taskType, context) {
  // 高复杂度任务 - 需要完整项目管理
  if (complexity === 'HIGH') {
    return {
      strategy: 'prd-new',
      ccpmCommands: [
        '/pm:prd-new',
        '/pm:issue-analyze'
      ],
      rationale: '系统级任务需要完整的项目规划和风险评估'
    }
  }
  
  // 中等复杂度 - 单任务跟踪
  if (complexity === 'MEDIUM') {
    return {
      strategy: 'issue-new', 
      ccmpCommands: ['/pm:issue-new'],
      rationale: '模块级任务需要任务跟踪和进度管理'
    }
  }
  
  // 低复杂度 - 直接实现
  return {
    strategy: 'skip',
    ccmpCommands: [],
    rationale: '简单任务直接实现更高效'
  }
}
```

## 📈 上下文感知增强

### 智能上下文收集

```javascript
function collectIntelligentContext(userRequest) {
  return {
    // 代码上下文
    codeContext: {
      recentFiles: analyzeRecentChanges(),
      relatedComponents: findRelatedCode(userRequest),
      dependencies: analyzeDependencies()
    },
    
    // 项目上下文  
    projectContext: {
      techStack: detectTechStack(),
      architecture: analyzeArchitecture(),
      codeStandards: loadCodingStandards()
    },
    
    // 历史上下文
    historyContext: {
      similarTasks: findSimilarTasks(userRequest),
      commonPatterns: analyzePatterns(),
      knowledgeBase: queryKnowledgeBase(userRequest)
    }
  }
}
```

### 上下文权重算法

```javascript
function calculateContextWeight(context, userRequest) {
  const weights = {
    codeRelevance: 0.4,    // 代码相关性
    projectFit: 0.3,       // 项目适配度  
    historyMatch: 0.2,     // 历史匹配度
    userPreference: 0.1    // 用户偏好
  }
  
  return Object.entries(weights).reduce((score, [dimension, weight]) => {
    return score + (evaluateDimension(context, dimension) * weight)
  }, 0)
}
```

## 🎯 决策输出格式

### 标准分析结果

```javascript
const AnalysisResult = {
  // 基础分析
  taskType: 'ui',           // 任务类型
  complexity: 'medium',     // 复杂度等级
  confidence: 0.85,         // 分析置信度
  
  // 执行策略
  pmStrategy: 'issue-new',  // 项目管理策略
  scExpert: 'design',       // SuperClaude专家
  
  // 上下文信息
  context: {
    relatedFiles: ['src/components/User.vue'],
    techConstraints: ['Vue 2.5.17', 'Element UI'],
    qualityRequirements: ['ESLint', 'Vue兼容性']
  },
  
  // 执行计划
  executionPlan: {
    phases: ['CCPM分析', 'SuperClaude实现', 'Domi验证'],
    estimatedTime: '30分钟',
    riskFactors: ['组件复杂度', '依赖兼容性']
  }
}
```

---

**下一步**: 查看 [三大核心指令](./03-commands.md) 了解具体功能实现。
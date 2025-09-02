# 调用关系图与工作流

## 🔄 完整调用关系架构

### 质量标准注入点架构图

```mermaid
graph TD
    A[用户需求输入] --> B[Domi智能分析引擎]
    
    B --> B1{意图识别}
    B --> B2{复杂度评估}  
    B --> B3{专家选择}
    B --> B4{质量标准加载}
    
    B4 --> Q1[Google质量标准]
    B4 --> Q2[Vue 2.5兼容标准]
    B4 --> Q3[Domi设计原则]
    B4 --> Q4[性能预算标准]
    
    B1 --> C{执行路径选择}
    
    C -->|复杂任务| D[CCPM项目管理层]
    C -->|中等任务| E[CCPM任务管理]
    C -->|简单任务| F[直接执行]
    
    D --> D1[claude --print "/pm:prd-new"]
    D --> D2[claude --print "/pm:issue-analyze"] 
    E --> E1[claude --print "/pm:issue-new"]
    
    D1 --> G[SuperClaude执行层]
    D2 --> G
    E1 --> G
    F --> G
    
    G --> G1{任务类型判断}
    
    G1 -->|UI任务| H[设计阶段]
    G1 -->|系统任务| I[架构阶段]
    G1 -->|修复任务| J[诊断阶段]
    G1 -->|优化任务| K[分析阶段]
    G1 -->|其他| L[直接实现]
    
    H --> H1[claude --print "/sc:design"]
    I --> I1[claude --print "/sc:architect"]
    J --> J1[claude --print "/sc:troubleshoot"]
    K --> K1[claude --print "/sc:improve"]
    
    H1 --> M[实现阶段]
    I1 --> M
    J1 --> N[修复验证]
    K1 --> O[优化验证]
    L --> M
    
    M --> M1[claude --print "/sc:implement"]
    
    %% 质量标准注入点
    Q1 --> H1
    Q2 --> H1
    Q3 --> H1
    Q1 --> I1
    Q2 --> I1
    Q1 --> J1
    Q2 --> J1
    Q4 --> K1
    Q1 --> M1
    Q2 --> M1
    
    M1 --> P[Domi质量保证层]
    N --> P
    O --> P
    
    P --> P1[Vue 2.5兼容性检查]
    P --> P2[ESLint质量检查]
    P --> P3[性能基准验证]
    P --> P4[Google标准验证]
    
    P1 --> R[质量报告生成]
    P2 --> R
    P3 --> R  
    P4 --> R
    
    R --> S[最终交付]
    
    %% 样式
    classDef qualityNode fill:#e1f5fe,stroke:#0277bd,stroke-width:2px
    classDef executeNode fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef outputNode fill:#e8f5e8,stroke:#388e3c,stroke-width:2px
    
    class Q1,Q2,Q3,Q4,P1,P2,P3,P4 qualityNode
    class H1,I1,J1,K1,M1 executeNode  
    class R,S outputNode
```

## 📊 质量标准引入时机详解

### 1. 设计原则注入 (Design Phase)

```javascript
// 在UI任务的设计阶段注入Domi设计原则
function injectDesignPrinciples(request, taskType) {
  if (taskType === 'ui') {
    const designPrinciples = loadDomiDesignPrinciples()
    
    const enhancedPrompt = `
UI设计需求: ${request}

## Domi设计原则 (严格遵循)
${designPrinciples}

设计要求:
- Vue 2.5.17严格兼容
- Element UI组件优先  
- 响应式设计考虑
- 用户体验优化
- 无障碍性考虑

请提供完整的组件设计方案
`
    
    return enhancedPrompt
  }
  
  return request
}
```

**注入点**: `/sc:design` 调用前
**影响范围**: UI组件设计、用户体验、交互逻辑

### 2. 技术约束注入 (Implementation Phase)

```javascript
// 在所有实现阶段注入技术约束
function injectTechnicalConstraints(request) {
  const constraints = {
    vue: "Vue 2.5.17严格兼容（禁止Vue 3语法）",
    syntax: "避免可选链和空值合并操作符", 
    node: "Node 14环境兼容",
    ui: "Element UI组件库优先",
    quality: "代码质量≥85分，遵循ESLint规则"
  }
  
  return `
${request}

## 技术约束 (不可违反)
${Object.entries(constraints).map(([key, value]) => `- ${value}`).join('\n')}
`
}
```

**注入点**: 所有 SuperClaude 调用前  
**影响范围**: 代码生成、技术选型、语法规范

### 3. 质量标准注入 (All Phases)

```javascript
// Google级质量标准注入
function injectQualityStandards(request) {
  const googleStandards = loadGoogleQualityStandards()
  
  return `
${request}

## Google级质量标准 (严格执行)
${googleStandards}

质量要求:
1. 代码可读性和可维护性
2. 完整的错误处理机制
3. 全面的边界情况考虑  
4. 性能优化和资源管理
5. 安全性和稳定性保证
6. 测试覆盖和验证完整
`
}
```

**注入点**: 所有执行阶段
**影响范围**: 代码质量、错误处理、性能考虑

## 🔗 自动化调用链路追踪

### 完整执行时序图

```mermaid
sequenceDiagram
    participant U as 用户
    participant D as Domi引擎
    participant Q as 质量标准库
    participant C as CCPM系统
    participant S as SuperClaude
    participant V as 验证系统
    participant R as 报告生成
    
    U->>D: /domi:dev "实现用户权限页面"
    
    Note over D: 1. 智能分析阶段
    D->>D: 意图识别 (UI, medium)
    D->>Q: 加载质量标准
    Q-->>D: Google标准 + Vue兼容标准 + 设计原则
    
    Note over D: 2. 项目管理阶段
    D->>C: claude --print "/pm:issue-new"
    C-->>D: CCPM任务分析结果
    
    Note over D: 3. 设计阶段 (UI任务)
    D->>D: 构建设计提示词 (注入设计原则)
    D->>S: claude --print "/sc:design" + 设计原则
    S-->>D: 设计方案结果
    
    Note over D: 4. 实现阶段  
    D->>D: 构建实现提示词 (注入技术约束+质量标准)
    D->>S: claude --print "/sc:implement" + 全部标准
    S-->>D: 完整实现代码
    
    Note over D: 5. 质量验证阶段
    D->>V: Vue 2.5兼容性检查
    V-->>D: 兼容性结果
    D->>V: ESLint质量检查  
    V-->>D: 代码质量结果
    D->>V: 性能基础验证
    V-->>D: 性能验证结果
    
    Note over D: 6. 报告生成
    D->>R: 生成综合质量报告
    R-->>D: 质量报告文档
    
    D-->>U: 完整交付 (代码+报告+标准验证)
```

## 🎯 质量标准分层架构

### Layer 1: 基础质量标准 (所有阶段)

```yaml
基础质量标准:
  语法规范:
    - Vue 2.5.17 Options API
    - ES6/ES2015 标准语法
    - 禁用可选链操作符
    - 禁用空值合并操作符
    
  代码风格:
    - ESLint规则严格遵循
    - Prettier格式化标准
    - 命名规范一致性
    - 注释完整性
    
  错误处理:
    - try-catch覆盖
    - 边界情况处理
    - 用户友好错误信息
    - 日志记录规范
```

### Layer 2: 设计质量标准 (UI任务)

```yaml
设计质量标准:
  用户体验:
    - 交互逻辑清晰
    - 响应式设计
    - 加载状态处理
    - 错误状态展示
    
  视觉规范:
    - Element UI设计语言
    - 颜色和字体一致性  
    - 布局和间距规范
    - 无障碍性考虑
    
  组件设计:
    - 单一职责原则
    - 可复用性设计
    - Props接口清晰
    - 事件命名规范
```

### Layer 3: 性能质量标准 (优化任务)

```yaml
性能质量标准:
  Web Vitals:
    - FCP ≤ 1.8s
    - LCP ≤ 2.5s  
    - CLS ≤ 0.1
    - FID ≤ 100ms
    
  技术指标:
    - Lighthouse分数 ≥ 85
    - 包体积增长 ≤ 100KB
    - 构建时间 ≤ 120s
    - 内存使用 ≤ 50MB
    
  代码性能:
    - 避免v-for + v-if
    - 计算属性优化
    - 事件监听清理
    - 组件懒加载
```

## 🔧 执行引擎实现

### Claude调用引擎

```javascript
class ClaudeExecutionEngine {
  constructor() {
    this.qualityStandards = new QualityStandardsManager()
    this.contextManager = new ContextManager()
  }
  
  async executeCommand(command, request, context) {
    // 1. 加载相关质量标准
    const standards = this.qualityStandards.getStandardsFor(
      context.taskType, 
      context.phase
    )
    
    // 2. 构建增强提示词
    const enhancedPrompt = this.buildEnhancedPrompt(
      request, 
      standards, 
      context
    )
    
    // 3. 执行Claude调用
    const result = await this.callClaude(command, enhancedPrompt)
    
    // 4. 结果验证和处理
    const validatedResult = await this.validateResult(
      result, 
      standards, 
      context
    )
    
    return validatedResult
  }
  
  buildEnhancedPrompt(request, standards, context) {
    const sections = [
      `核心需求: ${request}`,
      
      // CCPM上下文 (如果有)
      context.ccmpAnalysis ? 
        `## CCMP项目分析上下文\n${context.ccmpAnalysis}` : '',
      
      // 质量标准注入
      `## 质量标准 (严格执行)\n${standards.format()}`,
      
      // 技术约束
      `## 技术约束 (不可违反)\n${this.getTechnicalConstraints()}`,
      
      // 具体要求
      `## 实现要求\n${this.getImplementationRequirements(context)}`
    ].filter(Boolean).join('\n\n')
    
    return sections
  }
}
```

### 质量标准管理器

```javascript
class QualityStandardsManager {
  constructor() {
    this.standards = {
      google: this.loadGoogleStandards(),
      vue: this.loadVueStandards(),
      design: this.loadDesignPrinciples(),
      performance: this.loadPerformanceStandards()
    }
  }
  
  getStandardsFor(taskType, phase) {
    const applicable = []
    
    // 基础标准 (所有任务)
    applicable.push(this.standards.google, this.standards.vue)
    
    // 任务特定标准
    if (taskType === 'ui') {
      applicable.push(this.standards.design)
    }
    
    if (phase === 'optimize' || taskType === 'optimize') {
      applicable.push(this.standards.performance)
    }
    
    return new CombinedStandards(applicable)
  }
}
```

## 📈 执行效果监控

### 实时执行追踪

```javascript
const ExecutionTracker = {
  // 执行轨迹记录
  trackExecution: (sessionId, phase, command, result) => {
    const trace = {
      sessionId,
      timestamp: Date.now(),
      phase,
      command,
      
      // 执行指标
      metrics: {
        duration: result.duration,
        tokensUsed: result.tokensUsed,
        success: result.success,
        qualityScore: result.qualityScore
      },
      
      // 质量标准应用
      standardsApplied: result.standardsApplied,
      
      // 结果验证  
      validation: {
        vueCompatibility: result.validation.vue,
        codeQuality: result.validation.eslint,
        performance: result.validation.performance
      }
    }
    
    this.saveTrace(trace)
    this.updateMetrics(trace)
    
    return trace
  }
}
```

---

**下一步**: 查看 [质量保证体系](./05-quality.md) 了解完整的质量验证机制。
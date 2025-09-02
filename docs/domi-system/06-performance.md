# 性能监控体系

## 🚀 实时性能监控架构

### 多层次监控体系

```mermaid
graph TB
    A[用户请求] --> B[Domi性能监控系统]
    
    B --> C[实时监控层]
    B --> D[基准对比层]
    B --> E[预算治理层]
    B --> F[趋势分析层]
    
    C --> C1[Lighthouse实时审计]
    C --> C2[Web Vitals监控]
    C --> C3[资源加载监控]
    C --> C4[运行时性能监控]
    
    D --> D1[历史基准对比]
    D --> D2[回归检测算法]
    D --> D3[性能提升量化]
    D --> D4[竞品对比分析]
    
    E --> E1[性能预算配置]
    E --> E2[阈值告警系统]
    E --> E3[CI/CD集成检查]
    E --> E4[自动优化建议]
    
    F --> F1[长期趋势分析]
    F --> F2[性能数据挖掘]
    F --> F3[预测性维护]
    F --> F4[智能优化推荐]
    
    classDef monitor fill:#e8f5e8,stroke:#2e7d2e,stroke-width:2px
    classDef analysis fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    classDef alert fill:#ffebee,stroke:#d32f2f,stroke-width:2px
    classDef insight fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    
    class C1,C2,C3,C4 monitor
    class D1,D2,D3,D4 analysis
    class E1,E2,E3,E4 alert
    class F1,F2,F3,F4 insight
```

## 📊 Lighthouse集成监控

### 自动化性能审计

```javascript
const LighthouseMonitor = {
  // 审计配置
  auditConfig: {
    settings: {
      onlyCategories: ['performance'],
      output: 'json',
      chromeFlags: [
        '--headless',
        '--no-sandbox', 
        '--disable-gpu',
        '--disable-dev-shm-usage'
      ],
      throttlingMethod: 'simulate',
      emulatedFormFactor: 'desktop',
      locale: 'zh-CN'
    }
  },
  
  // 执行性能审计
  runAudit: async (url, options = {}) => {
    const config = { ...this.auditConfig, ...options }
    
    try {
      const auditResult = await lighthouse(url, config.settings)
      return this.parseAuditResult(auditResult)
    } catch (error) {
      throw new Error(`Lighthouse审计失败: ${error.message}`)
    }
  },
  
  // 解析审计结果
  parseAuditResult: (auditResult) => {
    const lhr = auditResult.lhr
    
    return {
      // 总体性能得分
      performance_score: Math.round(lhr.categories.performance.score * 100),
      
      // Core Web Vitals
      web_vitals: {
        first_contentful_paint: {
          value: lhr.audits['first-contentful-paint'].numericValue,
          displayValue: lhr.audits['first-contentful-paint'].displayValue,
          score: lhr.audits['first-contentful-paint'].score
        },
        largest_contentful_paint: {
          value: lhr.audits['largest-contentful-paint'].numericValue,
          displayValue: lhr.audits['largest-contentful-paint'].displayValue, 
          score: lhr.audits['largest-contentful-paint'].score
        },
        cumulative_layout_shift: {
          value: lhr.audits['cumulative-layout-shift'].numericValue,
          displayValue: lhr.audits['cumulative-layout-shift'].displayValue,
          score: lhr.audits['cumulative-layout-shift'].score
        },
        first_input_delay: {
          value: lhr.audits['max-potential-fid'].numericValue,
          displayValue: lhr.audits['max-potential-fid'].displayValue,
          score: lhr.audits['max-potential-fid'].score
        }
      },
      
      // 其他关键指标
      additional_metrics: {
        speed_index: {
          value: lhr.audits['speed-index'].numericValue,
          displayValue: lhr.audits['speed-index'].displayValue
        },
        time_to_interactive: {
          value: lhr.audits['interactive'].numericValue,
          displayValue: lhr.audits['interactive'].displayValue
        },
        total_blocking_time: {
          value: lhr.audits['total-blocking-time'].numericValue,
          displayValue: lhr.audits['total-blocking-time'].displayValue
        }
      },
      
      // 优化机会
      opportunities: lhr.audits,
      
      // 诊断信息
      diagnostics: this.extractDiagnostics(lhr.audits)
    }
  }
}
```

### Web Vitals阈值管理

```javascript
const WebVitalsThresholds = {
  // Google标准阈值
  google_standards: {
    first_contentful_paint: {
      good: 1800,        // 1.8s
      needs_improvement: 3000,    // 3.0s
      poor: Infinity
    },
    largest_contentful_paint: {
      good: 2500,        // 2.5s
      needs_improvement: 4000,    // 4.0s  
      poor: Infinity
    },
    first_input_delay: {
      good: 100,         // 100ms
      needs_improvement: 300,     // 300ms
      poor: Infinity
    },
    cumulative_layout_shift: {
      good: 0.1,
      needs_improvement: 0.25,
      poor: Infinity
    }
  },
  
  // Domi定制阈值 (更严格)
  domi_standards: {
    first_contentful_paint: {
      excellent: 1500,   // 1.5s
      good: 1800,        // 1.8s
      acceptable: 2500,  // 2.5s
      poor: Infinity
    },
    largest_contentful_paint: {
      excellent: 2000,   // 2.0s
      good: 2500,        // 2.5s
      acceptable: 3500,  // 3.5s
      poor: Infinity
    },
    lighthouse_performance: {
      excellent: 95,     // 95+
      good: 85,          // 85-94
      acceptable: 70,    // 70-84
      poor: 0           // <70
    }
  },
  
  // 评估性能等级
  assessPerformance: (metrics, standard = 'domi_standards') => {
    const thresholds = this[standard]
    const assessment = {}
    
    Object.entries(metrics).forEach(([metric, value]) => {
      if (thresholds[metric]) {
        const threshold = thresholds[metric]
        
        if (value <= threshold.excellent) {
          assessment[metric] = { grade: 'excellent', color: '#4caf50' }
        } else if (value <= threshold.good) {
          assessment[metric] = { grade: 'good', color: '#8bc34a' }
        } else if (value <= threshold.acceptable) {
          assessment[metric] = { grade: 'acceptable', color: '#ff9800' }
        } else {
          assessment[metric] = { grade: 'poor', color: '#f44336' }
        }
      }
    })
    
    return assessment
  }
}
```

## 📈 性能趋势分析

### 历史数据管理

```javascript
const PerformanceHistoryManager = {
  // 数据存储结构
  dataStructure: {
    csv_columns: [
      'timestamp', 'git_hash', 'git_branch',
      'lighthouse_score', 'fcp', 'lcp', 'fid', 'cls', 
      'tti', 'speed_index', 'tbt',
      'bundle_size', 'build_time', 'memory_usage',
      'node_version', 'optimization_flags', 'notes'
    ],
    
    retention_policy: {
      detailed_data: '90天',     // 详细数据保留90天
      daily_aggregates: '1年',   // 每日汇总保留1年  
      weekly_aggregates: '2年'   // 每周汇总保留2年
    }
  },
  
  // 记录性能数据
  recordMetrics: (metrics, context = {}) => {
    const record = {
      timestamp: new Date().toISOString(),
      git_hash: this.getGitHash(),
      git_branch: this.getGitBranch(),
      
      // 性能指标
      ...metrics,
      
      // 构建信息
      bundle_size: this.getBundleSize(),
      build_time: context.buildTime || null,
      memory_usage: this.getMemoryUsage(),
      
      // 环境信息  
      node_version: process.version,
      optimization_flags: context.optimizationFlags || '',
      notes: context.notes || ''
    }
    
    // 同时写入CSV和JSON
    this.appendToCSV(record)
    this.updateTrendsJSON(record)
    
    return record
  },
  
  // 趋势分析
  analyzeTrends: (timeframe = '30d') => {
    const data = this.getHistoricalData(timeframe)
    
    return {
      // 性能趋势
      performance_trends: this.calculateTrends(data, [
        'lighthouse_score', 'fcp', 'lcp', 'cls'
      ]),
      
      // 回归检测
      regressions: this.detectRegressions(data),
      
      // 改进量化
      improvements: this.quantifyImprovements(data),
      
      // 预测分析
      predictions: this.predictFuturePerformance(data)
    }
  }
}
```

### 性能回归检测算法

```javascript
const RegressionDetector = {
  // 回归检测算法
  detectRegressions: (historicalData, currentMetrics) => {
    const regressions = []
    const lookbackWindow = 7  // 检查最近7次记录
    
    // 获取基准数据
    const recentData = historicalData.slice(-lookbackWindow)
    const baseline = this.calculateBaseline(recentData)
    
    // 检测各项指标回归
    Object.entries(currentMetrics).forEach(([metric, currentValue]) => {
      if (baseline[metric]) {
        const regression = this.checkRegression(
          metric, 
          currentValue, 
          baseline[metric]
        )
        
        if (regression.isRegression) {
          regressions.push(regression)
        }
      }
    })
    
    return regressions
  },
  
  // 检查单项指标回归
  checkRegression: (metric, currentValue, baseline) => {
    // 不同指标的回归阈值
    const regressionThresholds = {
      lighthouse_score: 5,      // 下降5分
      first_contentful_paint: 300,  // 增加300ms
      largest_contentful_paint: 500, // 增加500ms
      cumulative_layout_shift: 0.05, // 增加0.05
      bundle_size: 51200      // 增加50KB
    }
    
    const threshold = regressionThresholds[metric] || 0
    let isRegression = false
    let severity = 'none'
    
    // 根据指标类型判断回归
    if (['lighthouse_score'].includes(metric)) {
      // 分数型指标 - 值下降为回归
      const decline = baseline.average - currentValue
      isRegression = decline > threshold
      severity = decline > threshold * 2 ? 'high' : 'medium'
    } else {
      // 时间/大小型指标 - 值上升为回归  
      const increase = currentValue - baseline.average
      isRegression = increase > threshold
      severity = increase > threshold * 2 ? 'high' : 'medium'
    }
    
    return {
      metric,
      isRegression,
      severity,
      currentValue,
      baselineValue: baseline.average,
      change: currentValue - baseline.average,
      changePercent: ((currentValue - baseline.average) / baseline.average * 100).toFixed(2),
      recommendation: this.getOptimizationRecommendation(metric, isRegression)
    }
  }
}
```

## 🎯 性能预算治理

### 智能预算管理

```javascript
const PerformanceBudgetGovernance = {
  // 预算配置管理
  budgetConfig: {
    // 静态预算 (固定阈值)
    static_budgets: {
      lighthouse_score: { target: 90, warning: 85, error: 75 },
      bundle_size: { target: 512000, warning: 768000, error: 1048576 }, // bytes
      build_time: { target: 120, warning: 180, error: 300 }  // seconds
    },
    
    // 动态预算 (基于历史数据)
    dynamic_budgets: {
      enabled: true,
      baseline_window: 30,  // 基于最近30次构建
      tolerance_factor: 1.1, // 允许10%的波动
      auto_adjust: true     // 自动调整预算
    }
  },
  
  // 预算合规检查
  checkCompliance: (currentMetrics, budgetType = 'static') => {
    const violations = []
    const warnings = []
    const passes = []
    
    if (budgetType === 'static') {
      const budgets = this.budgetConfig.static_budgets
      
      Object.entries(budgets).forEach(([metric, budget]) => {
        const value = currentMetrics[metric]
        
        if (value > budget.error) {
          violations.push({
            metric,
            value,
            threshold: budget.error,
            severity: 'error',
            action: 'block_deployment'
          })
        } else if (value > budget.warning) {
          warnings.push({
            metric, 
            value,
            threshold: budget.warning,
            severity: 'warning', 
            action: 'notify_team'
          })
        } else {
          passes.push({
            metric,
            value,
            threshold: budget.target,
            status: 'pass'
          })
        }
      })
    }
    
    return {
      status: violations.length > 0 ? 'FAIL' : warnings.length > 0 ? 'WARN' : 'PASS',
      violations,
      warnings, 
      passes,
      shouldBlock: violations.length > 0,
      recommendations: this.generateBudgetRecommendations(violations, warnings)
    }
  },
  
  // CI/CD集成脚本生成
  generateCIScript: () => {
    return `
#!/bin/bash
# Domi性能预算检查脚本

echo "🚀 开始性能预算检查..."

# 运行Lighthouse审计
npm run domi:optimize

# 检查结果
if [ $? -eq 0 ]; then
  echo "✅ 性能预算检查通过"
  exit 0
else
  echo "❌ 性能预算检查失败"
  echo "请查看performance-compliance-report.md获取详细信息"
  exit 1
fi
`
  }
}
```

### 性能优化建议引擎

```javascript
const OptimizationRecommendationEngine = {
  // 建议规则库
  recommendationRules: {
    // Bundle大小优化
    bundle_size: [
      {
        condition: (metrics) => metrics.bundle_size > 1048576, // >1MB
        priority: 'high',
        recommendations: [
          '启用代码分割 (Code Splitting)',
          '实现路由懒加载',
          '移除未使用的依赖',
          '启用Tree Shaking优化'
        ]
      },
      {
        condition: (metrics) => metrics.bundle_size > 512000, // >500KB  
        priority: 'medium',
        recommendations: [
          '压缩第三方库',
          '优化图片资源',
          '使用CDN加载常用库'
        ]
      }
    ],
    
    // FCP优化
    first_contentful_paint: [
      {
        condition: (metrics) => metrics.fcp > 3000, // >3s
        priority: 'high',
        recommendations: [
          '优化关键渲染路径',
          '减少阻塞渲染的资源',
          '实施资源预加载策略',
          '启用HTTP/2服务器推送'
        ]
      }
    ],
    
    // LCP优化  
    largest_contentful_paint: [
      {
        condition: (metrics) => metrics.lcp > 4000, // >4s
        priority: 'high', 
        recommendations: [
          '优化最大内容元素',
          '使用响应式图片',
          '实施图片懒加载',
          '优化字体加载策略'
        ]
      }
    ]
  },
  
  // 生成个性化建议
  generateRecommendations: (metrics, context = {}) => {
    const recommendations = []
    
    Object.entries(this.recommendationRules).forEach(([metric, rules]) => {
      rules.forEach(rule => {
        if (rule.condition(metrics)) {
          recommendations.push({
            metric,
            priority: rule.priority,
            recommendations: rule.recommendations,
            impact: this.estimateImpact(metric, metrics[metric]),
            effort: this.estimateEffort(rule.recommendations)
          })
        }
      })
    })
    
    // 按优先级和影响排序
    return recommendations.sort((a, b) => {
      const priorityWeight = { high: 3, medium: 2, low: 1 }
      return (priorityWeight[b.priority] * b.impact) - (priorityWeight[a.priority] * a.impact)
    })
  },
  
  // 生成优化路线图
  generateOptimizationRoadmap: (recommendations) => {
    return {
      immediate_actions: recommendations.filter(r => r.priority === 'high').slice(0, 3),
      short_term_goals: recommendations.filter(r => r.priority === 'medium').slice(0, 5),
      long_term_strategy: recommendations.filter(r => r.priority === 'low'),
      
      estimated_timeline: {
        immediate: '1-2周',
        short_term: '1-2月',
        long_term: '3-6月'
      },
      
      expected_improvements: {
        lighthouse_score: '+10-15分',
        load_time: '-20-30%',
        user_experience: '显著提升'
      }
    }
  }
}
```

## 📱 性能监控仪表板

### 实时监控界面

```html
<!-- 性能监控仪表板HTML模板 -->
<div id="performance-dashboard">
  <!-- 核心指标卡片 -->
  <div class="metrics-grid">
    <div class="metric-card lighthouse">
      <h3>Lighthouse得分</h3>
      <div class="score" :class="lighthouseGrade">{{ lighthouseScore }}</div>
      <div class="trend">{{ lighthouseTrend }}</div>
    </div>
    
    <div class="metric-card fcp">
      <h3>首次内容绘制</h3>
      <div class="value">{{ fcpValue }}ms</div>
      <div class="status" :class="fcpStatus">{{ fcpGrade }}</div>
    </div>
    
    <div class="metric-card lcp">
      <h3>最大内容绘制</h3>
      <div class="value">{{ lcpValue }}ms</div>
      <div class="status" :class="lcpStatus">{{ lcpGrade }}</div>
    </div>
    
    <div class="metric-card cls">
      <h3>累积布局偏移</h3>
      <div class="value">{{ clsValue }}</div>
      <div class="status" :class="clsStatus">{{ clsGrade }}</div>
    </div>
  </div>
  
  <!-- 趋势图表 -->
  <div class="charts-section">
    <canvas id="performance-trend-chart"></canvas>
  </div>
  
  <!-- 优化建议 -->
  <div class="recommendations-panel">
    <h3>🎯 优化建议</h3>
    <ul>
      <li v-for="rec in recommendations" :key="rec.id" :class="rec.priority">
        {{ rec.description }}
      </li>
    </ul>
  </div>
</div>
```

---

**下一步**: 查看 [使用指南](./07-usage.md) 了解如何快速开始使用Domi系统。
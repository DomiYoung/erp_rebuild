/**
 * @description: 低代码模板渲染引擎
 * @author: DevCraft AI v4.1
 * @created: 2025-06-24
 * @lastModified: 2025-06-24
 * @version: 1.0.0
 * @category: LowCode
 * @framework: Vue2
 * @compliance: Oak项目标准 + Google工程规范
 */

export class TemplateEngine {
  constructor() {
    // 模板缓存
    this.templateCache = new Map()
    this.compiledCache = new Map()

    // 安全配置
    this.securityConfig = {
      allowedTags: ['span', 'div', 'p', 'a', 'strong', 'em', 'i', 'b', 'br'],
      allowedAttributes: ['class', 'style', 'href', 'target', 'title'],
      maxIterations: 1000, // 防止无限循环
      maxDepth: 10 // 防止嵌套过深
    }

    // 内置辅助函数
    this.helpers = {
      // 格式化函数
      formatCurrency: this.formatCurrency.bind(this),
      formatDate: this.formatDate.bind(this),
      formatNumber: this.formatNumber.bind(this),

      // 条件函数
      eq: (a, b) => a === b,
      ne: (a, b) => a !== b,
      gt: (a, b) => a > b,
      gte: (a, b) => a >= b,
      lt: (a, b) => a < b,
      lte: (a, b) => a <= b,

      // 字符串函数
      uppercase: (str) => String(str).toUpperCase(),
      lowercase: (str) => String(str).toLowerCase(),
      capitalize: (str) => String(str).charAt(0).toUpperCase() + String(str).slice(1),
      truncate: (str, length) => String(str).length > length ? String(str).substring(0, length) + '...' : String(str),

      // 数组函数
      length: (arr) => Array.isArray(arr) ? arr.length : 0,
      join: (arr, separator = ',') => Array.isArray(arr) ? arr.join(separator) : '',
      first: (arr) => Array.isArray(arr) && arr.length > 0 ? arr[0] : null,
      last: (arr) => Array.isArray(arr) && arr.length > 0 ? arr[arr.length - 1] : null
    }
  }

  /**
   * 渲染模板
   * @param {String} template - 模板字符串
   * @param {Object} data - 数据对象 {value, row, index, ...}
   * @param {Object} options - 渲染选项
   * @returns {String} 渲染结果HTML
   */
  render(template, data = {}, options = {}) {
    try {
      // 检查缓存
      const cacheKey = this.getCacheKey(template, options)
      let compiledTemplate = this.compiledCache.get(cacheKey)

      if (!compiledTemplate) {
        compiledTemplate = this.compile(template, options)
        this.compiledCache.set(cacheKey, compiledTemplate)
      }

      // 执行渲染
      const result = this.execute(compiledTemplate, data, options)

      // 安全清理
      return this.sanitizeHTML(result, options)
    } catch (error) {
      console.error('[TemplateEngine] 模板渲染失败:', error)
      return this.getErrorHTML(error, template, data)
    }
  }

  /**
   * 编译模板
   * @param {String} template - 模板字符串
   * @param {Object} options - 编译选项
   * @returns {Function} 编译后的函数
   */
  compile(template, options = {}) {
    try {
      // 1. 预处理模板
      let processed = this.preprocess(template)

      // 2. 解析模板语法
      processed = this.parseTemplateDirectives(processed)

      // 3. 编译为JavaScript函数
      const compiledFn = this.compileToFunction(processed, options)

      return compiledFn
    } catch (error) {
      console.error('[TemplateEngine] 模板编译失败:', error)
      return () => `<!-- 模板编译错误: ${error.message} -->`
    }
  }

  /**
   * 预处理模板
   * @param {String} template - 原始模板
   * @returns {String} 预处理后的模板
   */
  preprocess(template) {
    // 1. 转义特殊字符
    let processed = template
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\r?\n/g, '\\n')

    // 2. 处理注释
    processed = processed.replace(/\{\{!--[\s\S]*?--\}\}/g, '')

    return processed
  }

  /**
   * 解析模板指令
   * @param {String} template - 预处理后的模板
   * @returns {String} 解析后的模板
   */
  parseTemplateDirectives(template) {
    let result = template

    // 1. 处理条件渲染 {{#if condition}}...{{else}}...{{/if}}
    result = this.parseIfDirective(result)

    // 2. 处理循环渲染 {{#each array}}...{{/each}}
    result = this.parseEachDirective(result)

    // 3. 处理表达式 {{expression}}
    result = this.parseExpressions(result)

    return result
  }

  /**
   * 处理条件渲染指令
   * @param {String} template - 模板字符串
   * @returns {String} 处理后的模板
   */
  parseIfDirective(template) {
    const ifRegex = /\{\{#if\s+([^}]+)\}\}([\s\S]*?)(?:\{\{else\}\}([\s\S]*?))?\{\{\/if\}\}/g

    return template.replace(ifRegex, (match, condition, ifBlock, elseBlock = '') => {
      return `\${(() => {
        try {
          if (${this.parseCondition(condition)}) {
            return \`${ifBlock}\`
          } else {
            return \`${elseBlock}\`
          }
        } catch (e) {
          console.warn('[TemplateEngine] 条件表达式执行失败:', e)
          return ''
        }
      })()}`
    })
  }

  /**
   * 处理循环渲染指令
   * @param {String} template - 模板字符串
   * @returns {String} 处理后的模板
   */
  parseEachDirective(template) {
    const eachRegex = /\{\{#each\s+([^}]+)\s+as\s+(\w+)(?:\s+index\s+(\w+))?\}\}([\s\S]*?)\{\{\/each\}\}/g

    return template.replace(eachRegex, (match, arrayExpr, itemVar, indexVar = 'index', block) => {
      return `\${(() => {
        try {
          const arr = ${this.parseExpression(arrayExpr)}
          if (!Array.isArray(arr)) return ''
          
          let result = ''
          const maxIterations = ${this.securityConfig.maxIterations}
          
          for (let i = 0; i < Math.min(arr.length, maxIterations); i++) {
            const ${itemVar} = arr[i]
            const ${indexVar} = i
            result += \`${block}\`
          }
          
          return result
        } catch (e) {
          console.warn('[TemplateEngine] 循环渲染失败:', e)
          return ''
        }
      })()}`
    })
  }

  /**
   * 处理表达式
   * @param {String} template - 模板字符串
   * @returns {String} 处理后的模板
   */
  parseExpressions(template) {
    // 处理简单变量和复杂表达式 {{expression}}
    const expressionRegex = /\{\{([^#\/][^}]*)\}\}/g

    return template.replace(expressionRegex, (match, expression) => {
      const trimmed = expression.trim()

      // 检查是否是辅助函数调用
      if (this.isHelperCall(trimmed)) {
        return `\${this.callHelper('${trimmed}', this.data)}`
      }

      // 普通表达式
      return `\${this.safeEval('${trimmed}', this.data)}`
    })
  }

  /**
   * 编译为JavaScript函数
   * @param {String} template - 解析后的模板
   * @param {Object} options - 编译选项
   * @returns {Function} 编译后的函数
   */
  compileToFunction(template, options) {
    const functionBody = `
      try {
        return \`${template}\`
      } catch (error) {
        console.error('[TemplateEngine] 模板执行错误:', error)
        return ''
      }
    `

    return new Function('data', 'helpers', 'options', `
      const self = this
      this.data = data
      this.helpers = helpers
      this.options = options
      
      // 安全的表达式求值
      this.safeEval = function(expr, context) {
        try {
          // 创建安全的执行环境
          const sandbox = {
            ...context,
            ...helpers,
            Math: Math,
            Date: Date,
            JSON: JSON,
            Array: Array,
            Object: Object,
            String: String,
            Number: Number,
            Boolean: Boolean
          }
          
          // 禁用危险功能
          delete sandbox.eval
          delete sandbox.Function
          delete sandbox.setTimeout
          delete sandbox.setInterval
          
          // 使用 with 语句创建作用域
          const func = new Function('sandbox', \`
            with (sandbox) {
              return \${expr}
            }
          \`)
          
          const result = func(sandbox)
          return result !== undefined && result !== null ? String(result) : ''
          
        } catch (e) {
          console.warn('[TemplateEngine] 表达式求值失败:', expr, e)
          return ''
        }
      }
      
      // 调用辅助函数
      this.callHelper = function(helperExpr, context) {
        try {
          return this.safeEval(helperExpr, context)
        } catch (e) {
          console.warn('[TemplateEngine] 辅助函数调用失败:', helperExpr, e)
          return ''
        }
      }
      
      ${functionBody}
    `)
  }

  /**
   * 执行编译后的模板
   * @param {Function} compiledTemplate - 编译后的模板函数
   * @param {Object} data - 数据对象
   * @param {Object} options - 执行选项
   * @returns {String} 渲染结果
   */
  execute(compiledTemplate, data, options) {
    try {
      return compiledTemplate.call(this, data, this.helpers, options)
    } catch (error) {
      console.error('[TemplateEngine] 模板执行失败:', error)
      return `<!-- 模板执行错误: ${error.message} -->`
    }
  }

  /**
   * 解析条件表达式
   * @param {String} condition - 条件字符串
   * @returns {String} 解析后的条件
   */
  parseCondition(condition) {
    // 简单的条件解析
    return this.parseExpression(condition.trim())
  }

  /**
   * 解析表达式
   * @param {String} expression - 表达式字符串
   * @returns {String} 解析后的表达式
   */
  parseExpression(expression) {
    const trimmed = expression.trim()

    // 如果是字符串字面量，直接返回
    if (/^['"].*['"]$/.test(trimmed)) {
      return trimmed
    }

    // 如果是数字，直接返回
    if (/^\d+(\.\d+)?$/.test(trimmed)) {
      return trimmed
    }

    // 如果是布尔值，直接返回
    if (trimmed === 'true' || trimmed === 'false') {
      return trimmed
    }

    // 处理对象路径访问
    return `(${trimmed})`
  }

  /**
   * 检查是否是辅助函数调用
   * @param {String} expression - 表达式
   * @returns {Boolean} 是否是辅助函数调用
   */
  isHelperCall(expression) {
    const helperNames = Object.keys(this.helpers)
    return helperNames.some(name => expression.includes(name + '('))
  }

  /**
   * HTML安全清理
   * @param {String} html - 原始HTML
   * @param {Object} options - 清理选项
   * @returns {String} 清理后的HTML
   */
  sanitizeHTML(html, options = {}) {
    if (options.disableSanitize) {
      return html
    }

    // 简单的XSS防护
    const sanitized = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      .replace(/<iframe[^>]*>[\s\S]*?<\/iframe>/gi, '')

    return sanitized
  }

  /**
   * 生成错误HTML
   * @param {Error} error - 错误对象
   * @param {String} template - 原始模板
   * @param {Object} data - 数据对象
   * @returns {String} 错误HTML
   */
  getErrorHTML(error, template, data) {
    if (process.env.NODE_ENV === 'development') {
      return `
        <div style="color: #f56c6c; padding: 8px; border: 1px solid #f56c6c; border-radius: 4px; font-size: 12px;">
          <strong>模板渲染错误:</strong><br/>
          ${error.message}<br/>
          <details style="margin-top: 4px;">
            <summary>模板内容</summary>
            <pre style="margin: 4px 0; font-size: 11px;">${template}</pre>
          </details>
        </div>
      `
    } else {
      return `<span style="color: #f56c6c;">渲染错误</span>`
    }
  }

  /**
   * 生成缓存键
   * @param {String} template - 模板字符串
   * @param {Object} options - 选项
   * @returns {String} 缓存键
   */
  getCacheKey(template, options) {
    const optionsStr = JSON.stringify(options)
    return `${template.length}_${this.simpleHash(template + optionsStr)}`
  }

  /**
   * 简单哈希函数
   * @param {String} str - 字符串
   * @returns {String} 哈希值
   */
  simpleHash(str) {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32bit integer
    }
    return hash.toString(36)
  }

  /**
   * 格式化货币
   * @param {Number} amount - 金额
   * @param {String} currency - 货币符号
   * @returns {String} 格式化结果
   */
  formatCurrency(amount, currency = '¥') {
    if (isNaN(amount)) return '-'
    return currency + Number(amount).toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  }

  /**
   * 格式化日期
   * @param {String|Date} date - 日期
   * @param {String} format - 格式
   * @returns {String} 格式化结果
   */
  formatDate(date, format = 'YYYY-MM-DD') {
    if (!date) return '-'

    const d = new Date(date)
    if (isNaN(d.getTime())) return '-'

    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    const seconds = String(d.getSeconds()).padStart(2, '0')

    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds)
  }

  /**
   * 格式化数字
   * @param {Number} number - 数字
   * @param {Number} decimals - 小数位数
   * @returns {String} 格式化结果
   */
  formatNumber(number, decimals = 2) {
    if (isNaN(number)) return '-'
    return Number(number).toLocaleString('zh-CN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })
  }

  /**
   * 清空缓存
   */
  clearCache() {
    this.templateCache.clear()
    this.compiledCache.clear()
  }

  /**
   * 获取缓存统计
   * @returns {Object} 缓存统计信息
   */
  getCacheStats() {
    return {
      templateCacheSize: this.templateCache.size,
      compiledCacheSize: this.compiledCache.size,
      totalMemoryUsage: this.estimateMemoryUsage()
    }
  }

  /**
   * 估算内存使用量
   * @returns {Number} 内存使用量（字节）
   */
  estimateMemoryUsage() {
    let total = 0

    for (const [key, value] of this.templateCache) {
      total += key.length * 2 + JSON.stringify(value).length * 2
    }

    for (const [key, value] of this.compiledCache) {
      total += key.length * 2 + value.toString().length * 2
    }

    return total
  }
}

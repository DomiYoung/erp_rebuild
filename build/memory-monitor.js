#!/usr/bin/env node
/**
 * Node.js 内存监控工具
 * 用于实时监控 Vue 开发服务器的内存使用情况
 * 当内存使用超过阈值时自动警告
 */

const chalk = require('chalk')

class MemoryMonitor {
  constructor(options = {}) {
    this.maxMemoryMB = options.maxMemoryMB || 1800 // 90% of 2GB
    this.warningMemoryMB = options.warningMemoryMB || 1500 // 75% of 2GB  
    this.checkInterval = options.checkInterval || 30000 // 30秒检查一次
    this.isRunning = false
    this.stats = {
      startTime: Date.now(),
      peakMemory: 0,
      warningCount: 0,
      alertCount: 0
    }
  }

  formatMemory(bytes) {
    return (bytes / 1024 / 1024).toFixed(2) + ' MB'
  }

  formatUptime(ms) {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m ${seconds % 60}s`
    } else if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`
    } else {
      return `${seconds}s`
    }
  }

  getMemoryInfo() {
    const memUsage = process.memoryUsage()
    const memoryMB = {
      rss: Math.round(memUsage.rss / 1024 / 1024),
      heapTotal: Math.round(memUsage.heapTotal / 1024 / 1024),
      heapUsed: Math.round(memUsage.heapUsed / 1024 / 1024),
      external: Math.round(memUsage.external / 1024 / 1024)
    }
    
    // 更新峰值内存
    if (memoryMB.rss > this.stats.peakMemory) {
      this.stats.peakMemory = memoryMB.rss
    }

    return memoryMB
  }

  checkMemoryUsage() {
    const memory = this.getMemoryInfo()
    const uptime = Date.now() - this.stats.startTime
    const rssMemory = memory.rss

    // 正常状态
    if (rssMemory < this.warningMemoryMB) {
      console.log(chalk.green(`✅ 内存正常: ${rssMemory}MB | 运行时间: ${this.formatUptime(uptime)}`))
      return 'normal'
    }
    
    // 警告状态
    if (rssMemory < this.maxMemoryMB) {
      this.stats.warningCount++
      console.log(chalk.yellow(`⚠️ 内存警告: ${rssMemory}MB (${((rssMemory/2048)*100).toFixed(1)}%) | 运行时间: ${this.formatUptime(uptime)}`))
      
      if (this.stats.warningCount % 3 === 0) {
        this.showOptimizationTips()
      }
      return 'warning'
    }

    // 危险状态
    this.stats.alertCount++
    console.log(chalk.red(`🚨 内存过高: ${rssMemory}MB (${((rssMemory/2048)*100).toFixed(1)}%) | 峰值: ${this.stats.peakMemory}MB`))
    
    if (this.stats.alertCount >= 3) {
      this.emergencyOptimization()
    }
    
    return 'critical'
  }

  showOptimizationTips() {
    console.log(chalk.cyan('\n💡 内存优化建议:'))
    console.log(chalk.cyan('  1. 关闭不需要的浏览器标签页'))
    console.log(chalk.cyan('  2. 重启开发服务器: Ctrl+C 然后重新运行 npm run dev'))
    console.log(chalk.cyan('  3. 考虑使用: npm run dev:optimized 启动优化模式'))
    console.log('')
  }

  emergencyOptimization() {
    console.log(chalk.red('\n🚨 紧急内存优化建议:'))
    console.log(chalk.red('  内存使用持续过高，建议立即采取以下行动:'))
    console.log(chalk.yellow('  1. 重启开发服务器 (必须)'))
    console.log(chalk.yellow('  2. 检查是否有内存泄漏'))
    console.log(chalk.yellow('  3. 考虑增加系统内存或使用更轻量的开发环境'))
    console.log('')
    
    // 触发垃圾回收
    if (global.gc) {
      console.log(chalk.blue('🔧 触发垃圾回收...'))
      global.gc()
    }
  }

  showDetailedStats() {
    const memory = this.getMemoryInfo()
    const uptime = Date.now() - this.stats.startTime
    
    console.log(chalk.blue('\n📊 详细内存统计:'))
    console.log(chalk.blue(`  RSS (总内存):     ${memory.rss}MB`))
    console.log(chalk.blue(`  Heap 总计:        ${memory.heapTotal}MB`)) 
    console.log(chalk.blue(`  Heap 已使用:      ${memory.heapUsed}MB`))
    console.log(chalk.blue(`  外部内存:         ${memory.external}MB`))
    console.log(chalk.blue(`  峰值内存:         ${this.stats.peakMemory}MB`))
    console.log(chalk.blue(`  运行时间:         ${this.formatUptime(uptime)}`))
    console.log(chalk.blue(`  警告次数:         ${this.stats.warningCount}`))
    console.log(chalk.blue(`  告警次数:         ${this.stats.alertCount}`))
    console.log('')
  }

  start() {
    if (this.isRunning) {
      console.log(chalk.yellow('⚠️ 内存监控已在运行'))
      return
    }

    console.log(chalk.green('🔍 启动内存监控 (每30秒检查一次)'))
    console.log(chalk.green(`📊 内存限制: ${this.maxMemoryMB}MB | 警告阈值: ${this.warningMemoryMB}MB`))
    console.log('')
    
    this.isRunning = true
    this.stats.startTime = Date.now()

    // 立即检查一次
    this.checkMemoryUsage()

    // 定时检查
    this.timer = setInterval(() => {
      this.checkMemoryUsage()
    }, this.checkInterval)

    // 每5分钟显示详细统计
    this.detailTimer = setInterval(() => {
      this.showDetailedStats()
    }, 300000)

    // 优雅退出处理
    process.on('SIGINT', () => {
      this.stop()
      process.exit(0)
    })

    process.on('SIGTERM', () => {
      this.stop()
      process.exit(0)
    })
  }

  stop() {
    if (!this.isRunning) {
      return
    }

    console.log(chalk.yellow('\n🛑 停止内存监控'))
    this.showDetailedStats()
    
    clearInterval(this.timer)
    clearInterval(this.detailTimer)
    this.isRunning = false
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  const monitor = new MemoryMonitor({
    maxMemoryMB: 1800,    // 90% of 2GB
    warningMemoryMB: 1500, // 75% of 2GB
    checkInterval: 30000   // 30秒检查一次
  })
  
  monitor.start()
}

module.exports = MemoryMonitor
'use strict'
/**
 * 内存优化的 Webpack 开发配置
 * 针对大型 Vue 项目的内存占用优化
 * 特别适用于包含 ag-grid、bpmn-js、gantt 等重型组件的项目
 */
const path = require('path')
const utils = require('./utils')
const webpack = require('webpack')
const config = require('../config')
const merge = require('webpack-merge')
const baseWebpackConfig = require('./webpack.base.conf')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const FriendlyErrorsPlugin = require('friendly-errors-webpack-plugin')

function resolve(dir) {
  return path.join(__dirname, '..', dir)
}

const HOST = process.env.HOST
const PORT = process.env.PORT && Number(process.env.PORT)

// 内存优化的开发配置
const memoryOptimizedConfig = merge(baseWebpackConfig, {
  mode: 'development',
  
  // 使用更轻量的 source map
  devtool: 'eval-cheap-source-map',
  
  module: {
    rules: utils.styleLoaders({
      sourceMap: false, // 关闭CSS source map以节省内存
      usePostCSS: true
    })
  },

  // 优化解析配置
  resolve: {
    // 减少解析的文件扩展名
    extensions: ['.js', '.vue', '.json'],
    // 限制模块搜索路径
    modules: [
      resolve('src'),
      resolve('node_modules')
    ],
    // 设置别名以减少解析时间
    alias: {
      'vue$': 'vue/dist/vue.esm.js',
      '@': resolve('src'),
      // 为重型库设置别名，启用懒加载
      'ag-grid-enterprise': resolve('src/utils/lazy-ag-grid.js'),
      'bpmn-js': resolve('src/utils/lazy-bpmn.js'),
      'dhtmlx-gantt': resolve('src/utils/lazy-gantt.js')
    }
  },

  // 内存优化的开发服务器配置
  devServer: {
    clientLogLevel: 'warning',
    historyApiFallback: {
      rewrites: [
        { from: /.*/, to: path.posix.join(config.dev.assetsPublicPath, 'index.html') }
      ]
    },
    hot: true,
    compress: true,
    host: HOST || config.dev.host,
    port: PORT || config.dev.port,
    open: config.dev.autoOpenBrowser,
    overlay: config.dev.errorOverlay ? { warnings: false, errors: true } : false,
    publicPath: config.dev.assetsPublicPath,
    proxy: config.dev.proxyTable,
    quiet: true,
    watchOptions: {
      // 优化文件监听以减少内存使用
      ignored: /node_modules/,
      aggregateTimeout: 600,
      poll: false
    },
    disableHostCheck: true,
    
    // 限制统计信息输出
    stats: {
      colors: true,
      modules: false,
      children: false,
      chunks: false,
      chunkModules: false,
      entrypoints: false,
      assets: false
    }
  },

  // 内存优化插件配置
  plugins: [
    new webpack.DefinePlugin({
      'process.env': require('../config/dev.env')
    }),
    
    // 优化的热更新插件
    new webpack.HotModuleReplacementPlugin(),
    
    // 减少包含的模块以节省内存
    new webpack.IgnorePlugin({
      resourceRegExp: /^\.\/locale$/,
      contextRegExp: /moment$/
    }),
    
    // 限制 chunk 数量以节省内存
    new webpack.optimize.LimitChunkCountPlugin({
      maxChunks: 10
    }),
    
    // HTML 插件优化配置
    new HtmlWebpackPlugin({
      filename: 'index.html',
      template: 'index.html',
      inject: true,
      favicon: resolve('favicon.ico'),
      title: 'Vue Admin (Memory Optimized)',
      minify: false, // 开发环境不压缩，节省构建时间和内存
      templateParameters: {
        BASE_URL: config.dev.assetsPublicPath + config.dev.assetsSubDirectory,
      },
    }),
    
    // 内存监控插件
    new webpack.ProgressPlugin((percentage, message, ...args) => {
      if (percentage === 0) {
        console.log('🚀 开始内存优化编译...')
        // 记录内存使用情况
        const memUsage = process.memoryUsage()
        console.log(`📊 初始内存: ${Math.round(memUsage.rss / 1024 / 1024)}MB`)
      } else if (percentage === 1) {
        const memUsage = process.memoryUsage()
        console.log(`✅ 编译完成，当前内存: ${Math.round(memUsage.rss / 1024 / 1024)}MB`)
      }
    })
  ],

  // 性能提示配置
  performance: {
    hints: false // 关闭性能提示以减少输出
  },

  // 优化配置
  optimization: {
    // 开发环境不拆分 chunks 以减少内存使用
    splitChunks: {
      chunks: 'async',
      cacheGroups: {
        default: false,
        vendors: false,
        // 只为重型库创建单独的 chunk
        heavyLibs: {
          name: 'heavy-libs',
          test: /[\\/]node_modules[\\/](ag-grid|bpmn-js|dhtmlx-gantt|echarts|vis-)[\\/]/,
          chunks: 'all',
          priority: 10,
          enforce: true
        }
      }
    },
    
    // 开发环境不压缩
    minimize: false
  },

  // 缓存配置以提高构建速度
  cache: {
    type: 'filesystem',
    buildDependencies: {
      config: [__filename]
    },
    cacheDirectory: resolve('node_modules/.cache/webpack')
  }
})

module.exports = memoryOptimizedConfig
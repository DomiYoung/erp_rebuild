/*
 *  @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-08-04 10:06:42
 * @LastEditors: your name
 * @LastEditTime: 2023-09-15 19:35:53
 */
// 在所有其他导入之前引入 polyfills
import './polyfills'
import Vue from 'vue'

import Cookies from 'js-cookie'

import 'normalize.css/normalize.css' // A modern alternative to CSS resets

import Element from 'element-ui'
import './styles/element-variables.scss'
// import 'element-ui/lib/theme-chalk/index.css'

import '@/styles/index.scss' // global css

import 'vis-network/styles/vis-network.min.css'

import App from './App'
import router from './router'
import store from './store'

import './icons' // icon
import './permission' // permission control
// import './mock' // simulation data
import '@/components/JJForm' // 通用表单
import '@/components/CommonSearch' // 通用列表查询
import '@/components/JJVisNetwork' // 通用网络关系图
import '@/components/JJuxCommonTable' // 通用可编辑表格

// 引入moment
import moment from 'moment'
import 'moment/locale/zh-cn'

// 使用中文时间
moment.locale('zh-cn')
Vue.prototype.$moment = moment

import * as filters from './filters' // global filters
import Mixin from './mixins'
Vue.mixin(Mixin)
import waterfall from 'vue-waterfall2'
Vue.use(waterfall)
import Print from 'vue-print-nb'
Vue.use(Print)
import smartParse from 'vue-smart-parse'
Vue.use(smartParse)
import preventReClick from '@/directive/preventReClick'
Vue.use(preventReClick)
import trim from '@/directive/trimEnterClick'
Vue.use(trim)

Vue.use(Element, {
  size: Cookies.get('size') || 'mini' // set element-ui default size
})

import {
  UTableColumn,
  UTable,
  UxGrid,
  UxTableColumn
} from 'umy-ui'
Vue.use(UTableColumn)
Vue.use(UTable)
Vue.use(UxGrid)
Vue.use(UxTableColumn)
Vue.prototype.$bus = new Vue()

import tag from './components/Tag'
Vue.use(tag)

// register global utility filters.
Object.keys(filters).forEach(key => {
  Vue.filter(key, filters[key])
})

import inputRule from './directive/input_rule'
Vue.use(inputRule)
// socket uri
import * as socketApi from './utils/socket'
Vue.prototype.socketApi = socketApi
import { message } from './utils/message'
Vue.prototype.$message = message

// 引入样式
import 'vue-easytable/libs/theme-default/index.css'
// 引入组件库
import { VeTable, VePagination, VeIcon, VeLoading, VeLocale } from 'vue-easytable'

Vue.use(VeTable)
Vue.use(VePagination)
Vue.use(VeIcon)
Vue.use(VeLoading)

Vue.prototype.$veLoading = VeLoading
Vue.prototype.$veLocale = VeLocale

Vue.config.productionTip = false
Vue.config.devtools = true

import buttonEffect from '@/directive/buttonEffect'

Vue.directive('button-effect', buttonEffect)

import './directive/rainbowSparkle'

new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})

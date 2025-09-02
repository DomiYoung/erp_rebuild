/*
 * @Author: etong
 * @Date: 2023-03-24 16:06:35
 * @LastEditTime: 2023-03-30 17:42:12
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\LowCodeComponents\Table\util.js
 * Think first, Program later
 */
import { amountFormat, number_format, parseTime, deepClone } from '@/utils/index'
import numberPrecision from 'number-precision'

function formatFloat(num) {
  return num && numberPrecision.times(num, 100)
}

function typeOf(val) {
  return typeof val
}

/**
 * @description: 多值展开值过滤
 * @param {*}
 * @return {*}
 */
const filterBoolObj = function(obj) {
  // 判断是否是数组 还是字符串
  if (typeof obj === 'object') {
    return obj && obj.filter(item => item) || []
  } else {
    // 字符串用逗号分隔
    return obj ? obj.indexOf(',') > 0 ? obj.split(',') : [obj] : []
  }
}

/**
 * @description: 将字符串转为json对象
 * @param {*}
 * @return {*}
 */
function convertStringToObj(str) {
  // 此处使用try catch 防止 json.parse 报错 导致程序出错
  try {
    return str && typeof str === 'string' ? eval('(' + str + ')') : {}
  } catch (error) {
    return {}
  }
}

export {
  amountFormat,
  number_format,
  parseTime,
  deepClone,
  formatFloat,
  typeOf,
  filterBoolObj,
  convertStringToObj
}

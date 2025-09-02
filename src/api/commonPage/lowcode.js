/*
 * @Author: etong
 * @Date: 2021-07-07 10:39:28
 * @LastEditTime: 2024-08-19 15:54:30
 * @LastEditors: yangtao yangtao123
 * @Description:
 * @FilePath: \oak\src\api\commonPage\lowcode.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 获取页面配置
const GetVOSettingInfo = async function(data) {
  return request({
    url: 'lc/ViewPage/GetVOSettingInfo',
    method: 'post',
    data
  })
}

// 获取页面数据
const GetViewData = function(data) {
  return request({
    url: 'lc/ViewPage/GetViewData',
    method: 'post',
    data
  })
}

// 删除
const Delbomodel = function(data) {
  return request({
    url: 'lc/lowcode/delbodata',
    method: 'post',
    data
  })
}

// 导出
const ExportList = function(data) {
  return request({
    url: 'lc/ViewPage/ExportList',
    method: 'post',
    data
  })
}
// 获取所有公式函数
const GetAllFormulas = function(data) {
  return request({
    url: 'tools/JJFormulas/GetAllFormulas',
    method: 'get',
    params: data
  })
}
// 校验公式是否合法
const ValidationFormula = function(data) {
  return request({
    url: 'tools/JJFormulas/ValidationFormula',
    method: 'get',
    params: data
  })
}

/**
 * 获取低代码配置JSON
 * @param {Object} data - 请求参数
 * @param {string} data.supplier_flag - 系统标识（如: "2" 表示oak系统）
 * @param {number|string} [data.id] - 路由/功能ID（兼容旧版）
 * @param {string} [data.router_url] - 路由URL（新版本推荐使用）
 * @returns {Promise} API响应
 */
export function GetFunctionJson(data) {
  return request({
    url: 'SupplierLogin/GetFunctionJson',
    method: 'get',
    params: data
  })
}

/**
 * 保存低代码配置JSON
 * @param {Object} data - 请求参数
 * @param {string} data.supplier_flag - 系统标识
 * @param {number|string} [data.id] - 路由/功能ID（兼容旧版）
 * @param {string} [data.router_url] - 路由URL（新版本推荐使用）
 * @param {string} data.lowcode_json - 配置JSON字符串
 * @returns {Promise} API响应
 */
export function SaveFunctionJson(data) {
  return request({
    url: 'SupplierLogin/SaveFunctionJson',
    method: 'post',
    data: data
  })
}

export default {
  GetVOSettingInfo,
  GetViewData,
  ExportList,
  Delbomodel,
  GetAllFormulas,
  ValidationFormula,
  GetFunctionJson,
  SaveFunctionJson
}

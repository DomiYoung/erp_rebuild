/**
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 人力成本自动入账API接口
 * @FilePath: src/views/finance/LaborCostMultiTab/api/laborCostApi.js
 */

import request from '@/utils/request'

// ==================== 计提汇总相关API ====================

/**
 * 创建成本预估
 * @param {Object} params - 参数对象
 * @param {string} params.period - 会计期间
 * @param {Array} params.ids - 选中的数据ID数组
 */
export function createEstimateLaborCost(params) {
  return request({
    url: '/nc/laborcosts/CreateEstimateLaborCost',
    method: 'post',
    data: params
  })
}

/**
 * 获取成本类型
 * @param {Object} params - 参数对象
 * @param {string} params.period - 会计期间
 * @param {Array} params.ids - 选中的数据ID数组
 */
export function GetCostTypeList(params) {
  return request({
    url: 'nc/LaborCosts/GetCostTypeList',
    method: 'get',
    params
  })
}

/**
 * 推送数据到NC系统
 * @param {Object} params - 参数对象
 * @param {Array} params.ids - 选中的数据ID数组
 */
export function pushToNcData(params) {
  return request({
    url: '/nc/LaborCosts/PushToNcData',
    method: 'post',
    data: params
  })
}

// ==================== 支付确认相关API ====================

/**
 * 获取交易流水
 * @param {Object} params - 参数对象
 * @param {Array} params.ids - 选中的数据ID数组
 */
export function getTransactionFlow(params) {
  return request({
    url: '/nc/LaborCostsConfirm/GenerateLaborCostsConfirmRecord',
    method: 'post',
    data: params
  })
}

/**
 * 推送到NC系统
 * @param {Object} params - 参数对象
 * @param {Array} params.ids - 选中的数据ID数组
 */
export function pushToNc(params) {
  return request({
    url: '/nc/LaborCostsConfirm/Push',
    method: 'post',
    data: params
  })
}

/**
 * 获取匹配明细
 * @param {Object} params - 参数对象
 * @param {string} params.id - 记录ID
 */
export function getMatchDetails(params) {
  return request({
    url: '/nc/LaborCostsConfirm/GetById?id=' + params.id,
    method: 'post',
    data: params
  })
}

/**
 * 保存匹配明细
 * @param {Object} params - 参数对象
 * @param {string} params.id - 记录ID
 * @param {Array} params.detail_list - 明细列表
 */
export function saveMatchDetails(params) {
  return request({
    url: '/nc/LaborCostsConfirm/Save',
    method: 'post',
    data: params
  })
}

/**
 * 删除匹配明细
 * @param {Object} params - 参数对象
 * @param {string} params.id - 记录ID
 */
export function DeleteMatchDetails(params) {
  return request({
    url: '/nc/LaborCostsConfirm/Delete',
    method: 'post',
    data: params
  })
}

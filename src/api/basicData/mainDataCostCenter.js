/*
 * @Descripttion: 主数据-成本中心
 * @Author: etong
 * @Date: 2022-04-18 20:46:11
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-06 10:04:21
 */
import request from '@/utils/request'

// 成本中心下拉列表
const GetCostCenterSelectList = function (data) {
  return request({
    url: 'erp/MainData/GetCostCenterSelectList',
    method: 'get',
    params: data
  })
}
// 判断当前成本中心的部门是否有关联部门
const GetCostCenterRelevanceMsg = function (data) {
  return request({
    url: 'erp/MainData/GetCostCenterRelevanceMsg',
    method: 'get',
    params: data
  })
}
export default {
  GetCostCenterSelectList,
  GetCostCenterRelevanceMsg
}

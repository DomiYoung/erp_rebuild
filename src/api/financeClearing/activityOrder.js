/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-06-29 12:00:32
 * @LastEditors: WangQi
 * @LastEditTime: 2021-07-22 14:32:54
 */
// 财务结算
import request from '@/utils/request'

// 活动订单列表
const GetPromotionUsedInfo = function(data) {
  return request({
    url: 'Settlement/GetPromotionUsedInfo',
    method: 'get',
    params: data
  })
}
// 活动订单列表导出
const ExportPromotionUsedInfo = function(data) {
  return request({
    url: 'Settlement/ExportPromotionUsedInfo',
    method: 'get',
    params: data
  })
}
export default {
  GetPromotionUsedInfo,
  ExportPromotionUsedInfo
}

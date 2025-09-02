/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-06-22 11:01:32
 * @LastEditors: WangQi
 * @LastEditTime: 2022-06-22 11:23:49
 */
import request from '@/utils/request'
// 列表查询
const GetBcstMcnSalesStatisticList = function(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/GetBcstMcnSalesStatisticList',
    method: 'get',
    params: data
  })
}
// 导出
const ExportBcstMcnSalesStatisticList = function(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/ExportBcstMcnSalesStatisticList',
    method: 'get',
    params: data
  })
}
// 红人下拉列表
const GetMcnSalesHrList = function(data) {
  return request({
    url: '/BcstGoodsSalesStatistic/GetMcnSalesHrList',
    method: 'get',
    params: data
  })
}
export default {
  GetBcstMcnSalesStatisticList,
  ExportBcstMcnSalesStatisticList,
  GetMcnSalesHrList
}

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-12-08 17:53:29
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-08 18:06:58
 */
import request from '@/utils/request'

// 获取今日销售额
const GetTodaySalesAmount = function(data) {
  return request({
    url: 'DataScreen/GetTodaySalesAmount',
    method: 'get',
    params: data
  })
}
// 获取今日发货订单和发货商品件数
const GetTodayConsignTradeAndGoodsCount = function(data) {
  return request({
    url: 'DataScreen/GetTodayConsignTradeAndGoodsCount',
    method: 'get',
    params: data
  })
}
// 获取当月销售统计
const GetMonthlySalesStatistics = function(data) {
  return request({
    url: 'DataScreen/GetMonthlySalesStatistics',
    method: 'get',
    params: data
  })
}
// 获取今日下单人数
const GetTodayTradeNum = function(data) {
  return request({
    url: 'DataScreen/GetTodayTradeNum',
    method: 'get',
    params: data
  })
}
// 获取当月仓库发货单量
const GetMonthlyWarehouseOrderQuantity = function(data) {
  return request({
    url: 'DataScreen/GetMonthlyWarehouseOrderQuantity',
    method: 'get',
    params: data
  })
}
// 获取销售额top20的店铺
const GetTodayShopSalesAmountTop = function(data) {
  return request({
    url: 'DataScreen/GetTodayShopSalesAmountTop',
    method: 'get',
    params: data
  })
}
// 获取销售额top20的商品
const GetTodayGoodsSalesAmountTop = function(data) {
  return request({
    url: 'DataScreen/GetTodayGoodsSalesAmountTop',
    method: 'get',
    params: data
  })
}
// 获取今日交易渠道
const GetTodayTransactionChannel = function(data) {
  return request({
    url: 'DataScreen/GetTodayTransactionChannel',
    method: 'get',
    params: data
  })
}
// 获取今日订单走势
const GetTodayOrderTrend = function(data) {
  return request({
    url: 'DataScreen/GetTodayOrderTrend',
    method: 'get',
    params: data
  })
}
// 获取发货量top10的省份
const GetTodayProvinceConsignTop = function(data) {
  return request({
    url: 'DataScreen/GetTodayProvinceConsignTop',
    method: 'get',
    params: data
  })
}

export default {
  GetTodaySalesAmount,
  GetTodayConsignTradeAndGoodsCount,
  GetMonthlySalesStatistics,
  GetTodayTradeNum,
  GetMonthlyWarehouseOrderQuantity,
  GetTodayShopSalesAmountTop,
  GetTodayGoodsSalesAmountTop,
  GetTodayTransactionChannel,
  GetTodayOrderTrend,
  GetTodayProvinceConsignTop
}

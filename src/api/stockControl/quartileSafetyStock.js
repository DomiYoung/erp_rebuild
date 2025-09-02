/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-08-01 11:21:29
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-01 17:12:33
 */
import request from '@/utils/request'

// 获取Z-score、SLA下拉列表
const GetStockPlanSafetyFactorNoPercentList = function (data) {
  return request({
    url: 'erp/Common/GetStockPlanSafetyFactorNoPercentList',
    method: 'get',
    params: data
  })
}

// 修改库存
const UpdateQuartileSafetyStock = function (data) {
  return request({
    url: 'erp/StockPlan/UpdateQuartileSafetyStock',
    method: 'post',
    data: data
  })
}

// 重算
const QuartileSafetyStock = function (data) {
  return request({
    url: 'erp/StockPlan/QuartileSafetyStock',
    method: 'post',
    data: data
  })
}
export default {
  GetStockPlanSafetyFactorNoPercentList,
  UpdateQuartileSafetyStock,
  QuartileSafetyStock
}

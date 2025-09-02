/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-10-12 17:08:23
 * @LastEditors: WangQi
 * @LastEditTime: 2023-10-12 17:08:34
 */
import request from '@/utils/request'
// MRP需求计划计算
export const ExecMrpProductionMaterialShortageList = function (data) {
  return request({
    url: 'erp/StockPlan/ExecMrpProductionMaterialShortageList',
    method: 'get',
    params: data
  })
}
// MRP生产分析备注修改
export const UpdateMrpProductionRemark = function (data) {
  return request({
    url: 'erp/StockPlan/UpdateMrpProductionRemark',
    method: 'post',
    data
  })
}
// 生产订单计划开始、结束日期修改
export const UpdateMrpProductionStartDate = function (data) {
  return request({
    url: 'erp/StockPlan/UpdateMrpProductionStartDate',
    method: 'post',
    data
  })
}

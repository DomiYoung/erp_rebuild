/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-02-23 17:55:18
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-27 17:48:18
 */
import request from '@/utils/request'

// MRP缺货表数据查询GetList
const GetMrpProductionMaterialShortageList = function(data) {
  return request({
    url: 'erp/StockPlan/GetMrpProductionMaterialShortageList',
    method: 'post',
    data: data
  })
}
// 导出
const ExportMrpProductionMaterialShortageList = function(data) {
  return request({
    url: 'erp/StockPlan/ExportMrpProductionMaterialShortageList',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}
export default {
  GetMrpProductionMaterialShortageList,
  ExportMrpProductionMaterialShortageList
}

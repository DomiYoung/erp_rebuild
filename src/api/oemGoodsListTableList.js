/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-11-14 15:34:38
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-11-23 10:50:38
 * @FilePath: \oak\src\api\oemGoodsListTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查看图标数据
export function GetStockPlanList(data) {
  return request({
    url: 'erp/StockPlan/GetStockPlanList',
    method: 'get',
    params: data
  })
}

// 调整本月需求计划
export function UpdateDemandPlan(data) {
  return request({
    url: 'erp/StockPlan/UpdateDemandPlan',
    method: 'post',
    data: data
  })
}

// 根据商品和委外商修改提前期
export function UpdateLeadDay(data) {
  return request({
    url: 'erp/StockPlan/UpdateLeadDay',
    method: 'post',
    data: data
  })
}


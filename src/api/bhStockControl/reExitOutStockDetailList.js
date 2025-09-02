/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-06 14:39:29
 */
import request from '@/utils/request'

// 复出境 出库明细列表(保宏出库信息)
const GetReturnExitOrderStockOutSkuList = function (data) {
  return request({
    url: 'wmsoak/GetReturnExitOrderStockOutSkuList',
    method: 'get',
    params: data
  })
}
export default {
    GetReturnExitOrderStockOutSkuList
}
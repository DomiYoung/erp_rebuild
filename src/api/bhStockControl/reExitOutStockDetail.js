/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-12-02 13:42:38
 */
import request from '@/utils/request'

// 查询复出境相关信息(出库)
const GetReturnExitOrderStockOutDetail = function (data) {
  return request({
    url: 'wmsoak/GetReturnExitOrderStockOutDetail',
    method: 'get',
    params: data
  })
}

const GetReturnExitWdtStockOutDetail = function (data) {
  return request({
    url: 'wmsoak/GetReturnExitWdtStockOutDetail',
    method: 'get',
    params: data
  })
}

export default {
    GetReturnExitOrderStockOutDetail,
    GetReturnExitWdtStockOutDetail
}
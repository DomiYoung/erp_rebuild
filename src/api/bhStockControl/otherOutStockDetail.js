/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-25 13:25:20
 */
import request from '@/utils/request'

// 货品详情
const GetOtherStockOutDetail = function (data) {
  return request({
    url: 'wmsoak/GetOtherStockOutDetail',
    method: 'get',
    params: data
  })
}

// 旺店通出库详情
const GetOtherWdtStockOutDetail = function (data) {
  return request({
    url: 'wmsoak/GetOtherWdtStockOutDetail',
    method: 'get',
    params: data
  })
}

// 推送
const PushOtherStockOut = function (data) {
  return request({
    url: 'wmsoak/PushOtherStockOut',
    method: 'post',
    data: data
  })
}

export default {
  GetOtherStockOutDetail,
  PushOtherStockOut,
  GetOtherWdtStockOutDetail
}
/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-25 17:23:23
 */
import request from '@/utils/request'

// 货品详情
const GetStockChangeDetail = function (data) {
  return request({
    url: 'wmsoak/GetStockChangeDetail',
    method: 'get',
    params: data
  })
}

// 推送旺店通
const GoodsChangePushWdt = function (data) {
  return request({
    url: 'wmsoak/GoodsChangePushWdt',
    method: 'post',
    data: data
  })
}

const GetStockInfoList = function (data) {
  return request({
    url: 'wmsoak/GetStockInfoList',
    method: 'get',
    params: data
  })
}
export default {
  GetStockChangeDetail,
  GoodsChangePushWdt,
  GetStockInfoList
}
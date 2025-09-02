/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: your name
 * @LastEditTime: 2021-03-01 10:47:16
 */
import request from '@/utils/request'

// 查询
const  GetWmsStockBatchSkuList = function(data) {
    return request({
      url: 'wmsoak/GetWmsStockBatchSkuList',
      method: 'get',
      params: data
    })
  }
  export default {
    GetWmsStockBatchSkuList
}
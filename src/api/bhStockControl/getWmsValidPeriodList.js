/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: your name
 * @LastEditTime: 2021-02-26 19:32:45
 */
import request from '@/utils/request'

// 查询
const  GetExpiryDateInventoryList = function(data) {
    return request({
      url: 'wmsoak/GetExpiryDateInventoryList',
      method: 'get',
      params: data
    })
  }
  export default {
    GetExpiryDateInventoryList
}
/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-06 11:10:25
 */
import request from '@/utils/request'

// 查询
const  GetStockChangeList = function(data) {
    return request({
      url: 'wmsoak/GetStockChangeList',
      method: 'get',
      params: data
    })
  }
  export default {
    GetStockChangeList 
}
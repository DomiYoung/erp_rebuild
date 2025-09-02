/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors:  cc
 * @LastEditTime: 2020-10-23 14:20:08
 */
import request from '@/utils/request'

// 查询
const  GetSourceBondedStockOutList = function(data) {
    return request({
      url: 'wmsoak/GetSourceBondedStockOutList',
      method: 'get',
      params: data
    })
  }
  export default {
    GetSourceBondedStockOutList
}
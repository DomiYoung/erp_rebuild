/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: your name
 * @LastEditTime: 2021-03-01 10:48:48
 */
import request from '@/utils/request'

// 查询
const  GetProductBatchManageList = function(data) {
    return request({
      url: 'wmsoak/GetProductBatchManageList',
      method: 'get',
      params: data
    })
  }
  export default {
    GetProductBatchManageList
}
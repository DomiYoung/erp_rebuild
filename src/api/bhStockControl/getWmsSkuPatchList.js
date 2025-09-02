/*
 * @Descripttion: 
 * @version: 
 * @Author: 
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-01-28 10:37:59
 */
import request from '@/utils/request'

// 查询
const  GetProductInventoryList = function(data) {
    return request({
      url: 'wmsoak/GetProductInventoryList',
      method: 'get',
      params: data
    })
}

export default {
    GetProductInventoryList
}
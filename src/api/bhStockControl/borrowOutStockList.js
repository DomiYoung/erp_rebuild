/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-11 17:28:21
 */
import request from '@/utils/request'

// 查询
const GetOtherStockOutLendList = function(data) {
    return request({
      url: 'wmsoak/GetOtherStockOutLendList',
      method: 'get',
      params: data
    })
}

export default {
    GetOtherStockOutLendList 
}
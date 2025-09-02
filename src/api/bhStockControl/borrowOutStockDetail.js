/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-12 15:55:01
 */
import request from '@/utils/request'

// 查询
const GetLendDetail = function(data) {
    return request({
      url: 'wmsoak/GetLendDetail',
      method: 'get',
      params: data
    })
}

export default {
    GetLendDetail 
}
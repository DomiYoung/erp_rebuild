/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-25 11:41:21
 */
import request from '@/utils/request'

// 查询
const GetWmsStockSkuList = function(data) {
    return request({
      url: 'wmsoak/GetWmsStockSkuList',
      method: 'get',
      params: data
    })
}

export default {
  GetWmsStockSkuList 
}
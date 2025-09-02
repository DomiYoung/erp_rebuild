/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-02-01 14:18:03
 */
import request from '@/utils/request'

// 查询
const  GetInventoryList = function(data) {
    return request({
      url: 'wmsoak/GetInventoryList',
      method: 'get',
      params: data
    })
}
// 查询 货品仓库库存
const  GetSkuInventory = function(data) {
  return request({
    url: 'wmsoak/GetSkuInventory',
    method: 'get',
    params: data
  })
}
// 查询 货品库存详情
const  GetSkuInventoryDetail = function(data) {
  return request({
    url: 'wmsoak/GetSkuInventoryDetail',
    method: 'get',
    params: data
  })
}
// 查询 货品库位库存
const  GetSkuPositionInventory = function(data) {
  return request({
    url: 'wmsoak/GetSkuPositionInventory',
    method: 'get',
    params: data
  })
}
// 查询 货品批次库存
const  GetSkuBatchInventory = function(data) {
  return request({
    url: 'wmsoak/GetSkuBatchInventory',
    method: 'get',
    params: data
  })
};

export default {
    GetInventoryList,
    GetSkuInventory,
    GetSkuPositionInventory,
    GetSkuBatchInventory,
    GetSkuInventoryDetail
}
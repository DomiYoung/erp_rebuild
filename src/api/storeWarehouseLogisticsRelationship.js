/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-12-14 10:22:36
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-12-14 15:28:00
 * @FilePath: \oak\src\api\storeWarehouseLogisticsRelationship.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 新增店铺&仓库关系表数据
export function AddCfgShopConfig(data) {
  return request({
    url: 'ManualOrder/AddCfgShopConfig',
    method: 'post',
    data
  })
}

// 获取店铺下拉数据源
export function GetAllShops(data) {
  return request({
    url: 'ApiCommon/GetAllShops',
    method: 'get',
    params: data
  })
}

// 获取发货仓库下拉数据源
export function GetAllWarehouses(data) {
  return request({
    url: 'ApiCommon/GetAllWarehouses',
    method: 'get',
    params: data
  })
}

// 获取所有物流信息
export function GetAllLogistics(data) {
  return request({
    url: 'ApiCommon/GetAllLogistics',
    method: 'get',
    params: data
  })
}

// 新增店铺&物流关系表数据
export function AddCfgLogisticsShopConfig(data) {
  return request({
    url: 'ManualOrder/AddCfgLogisticsShopConfig',
    method: 'post',
    data
  })
}

// 新增物流数据
export function AddCfgLogisticsConfig(data) {
  return request({
    url: 'ManualOrder/AddCfgLogisticsConfig',
    method: 'post',
    data
  })
}


/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-08-16 15:27:43
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-02-02 14:25:56
 * @FilePath: \oak\src\api\moldInformation.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

export function SaveMouldConfig(data) {
  return request({
    url: 'erp/MouldConfig/SaveMouldConfig',
    method: 'post',
    data: data
  })
}

//  模具返款详细信息
export function GetMouldOrderDetails(data) {
  return request({
    url: 'erp/MouldOrder/GetMouldOrderDetails',
    method: 'get',
    params: data
  })
}

// 添加物料列表
export function GetMouldOrderGoodsList(data) {
  return request({
    url: 'erp/MouldOrder/GetMouldOrderGoodsList',
    method: 'post',
    data: data
  })
}

// 物料入库明细
export function GetMouldOrderStockIn(data) {
  return request({
    url: 'erp/MouldOrder/GetMouldOrderStockIn',
    method: 'post',
    data: data
  })
}

// 物料出库明细
export function GetMouldOrderStockOut(data) {
  return request({
    url: 'erp/MouldOrder/GetMouldOrderStockOut',
    method: 'post',
    data: data
  })
}

// 物料文件导入
export function ImportGoodsListForMouldRebates(data) {
  return request({
    url: 'erp/MouldOrder/ImportGoodsListForMouldRebates',
    method: 'post',
    data: data
  })
}

export function GetMouldExportList(data) {
  return request({
    url: 'erp/MouldOrder/GetMouldExportList',
    method: 'get',
    params: data
  })
}

// 保存前校验
export function GetSaveAfter(data) {
  return request({
    url: 'erp/MouldOrder/GetSaveAfter',
    method: 'post',
    data: data
  })
}


/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2021-01-05 16:07:11
 */
import request from '@/utils/request'
// 新增
export function CreateOrUpdateAsn(data) {
  return request({
    url: 'wmsoak/CreateOrUpdateAsn',
    method: 'post',
    data: data
  })
}

// 删除
export function DeleteAsns(data) {
    return request({
      url: 'wmsoak/DeleteAsns',
      method: 'post',
      data: data
    })
}

// 调拨单
export function GetAllotGoodsList(data) {
  return request({
    url: 'wmsoak/GetAllotGoodsList',
    method: 'post',
    data: data
  })
}

// ASN详情
export function GetAsnWithPageTurning(data) {
  return request({
    url: 'wmsoak/GetAsnWithPageTurning',
    method: 'get',
    params: data
  })
}

// 收货单详情
export function GetAsnStockInDetailByAsnId(data) {
  return request({
    url: 'wmsoak/GetAsnStockInDetailByAsnId',
    method: 'get',
    params: data
  })
}

// 收货批次
export function GetAsnStockInBatchByAsnId(data) {
  return request({
    url: 'wmsoak/GetAsnStockInBatchByAsnId',
    method: 'get',
    params: data
  })
}

// 收货操作日志
export function GetAsnStockInOperationLogByAsnId(data) {
  return request({
    url: 'wmsoak/GetAsnStockInOperationLogByAsnId',
    method: 'get',
    params: data
  })
}

// 旺店通入库详情
export function GetAsnErpStockInInfoByAsnId(data) {
  return request({
    url: 'wmsoak/GetAsnErpStockInInfoByAsnId',
    method: 'get',
    params: data
  })
}

// 获取货品备案信息
export function GetGoodsInfoBySpecNo(data) {
  return request({
    url: 'wmsoak/GetGoodsInfoBySpecNo',
    method: 'get',
    params: data
  })
}

// ASN导入
export function ImportAsnExcel(data) {
  return request({
    url: 'wmsoak/ImportAsnExcel',
    method: 'post',
    data: data
  })
}

// ASN导出
export function ExportAsnExcelById(data) {
  return request({
    url: 'wmsoak/ExportAsnExcelById',
    method: 'get',
    params: data
  })
}

// 提交保宏
export function SyncAsnToBhById(data) {
  return request({
    url: 'wmsoak/SyncAsnToBhById',
    method: 'get',
    params: data
  })
}
// 同步asn
export function SyncStockInDetailByAsnCode(data) {
  return request({
    url: 'wmsoak/SyncStockInDetailByAsnCode',
    method: 'post',
    data: data
  })
}

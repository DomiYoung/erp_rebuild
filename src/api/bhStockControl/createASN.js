/*
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-19 10:35:03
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

// 采购单
export function GetPurchaseList(data) {
  return request({
    url: 'wmsoak/GetPurchaseList',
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
export function GetAsnPageTurning(data) {
  return request({
    url: 'wmsoak/GetAsnPageTurning',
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

// 获取上一个人的信息
export function GetLatestAsn(data) {
  return request({
    url: 'wmsoak/GetLatestAsn',
    method: 'get',
    params: data
  })
}

// 手动同步
export function SycnTransferOrderManually(data) {
  return request({
    url: 'TransferOrder/SycnTransferOrderManually',
    method: 'POST',
    data
  })
}

// 根据申请单获取推送入库列表
export function GetPushEntryListByAsnId(data) {
  return request({
    url: 'wmsoak/GetPushEntryListByAsnId',
    method: 'get',
    params: data
  })
}

// 根据申请单推送指定源单
export function PushEntryByAsnId(data) {
  return request({
    url: 'wmsoak/PushEntryByAsnId',
    method: 'post',
    data
  })
}
// 查询采购退货单货品列表
export function GetPurchaseRefundList(data) {
  return request({
    url: 'wmsoak/GetPurchaseRefundList',
    method: 'post',
    data
  })
}
// 查询销售单货品列表
export function GetTarnsactionList(data) {
  return request({
    url: 'wmsoak/GetTarnsactionList',
    method: 'post',
    data
  })
}

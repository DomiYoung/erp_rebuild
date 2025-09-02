/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-01-18 10:11:41
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-13 15:36:07
 */
import request from '@/utils/request'

// 仓库下拉列表
const GetWarehouseList = function (data) {
  return request({
    url: 'Purchase/GetWarehouseList',
    method: 'get',
    params: data
  })
}

// 查询退货单列表
const GetPurchaseRefundOrderList = function (data) {
  return request({
    url: 'Purchase/GetPurchaseRefundOrderList',
    method: 'get',
    params: data
  })
}

// 查询采购退货单明细
const GetPurchaseRefundOrderDetailById = function (data) {
  return request({
    url: 'Purchase/GetPurchaseRefundOrderDetailById',
    method: 'get',
    params: data
  })
}
// 查询退货出库单详情
const GetStockoutPurchaseReturnDetailByNo = function (data) {
  return request({
    url: 'Purchase/GetStockoutPurchaseReturnDetailByNo',
    method: 'get',
    params: data
  })
}
// 保存退货单明细
const EditPurchaseRefundOrder = function (data) {
  return request({
    url: 'Purchase/EditPurchaseRefundOrder',
    method: 'post',
    data: data
  })
}
// 退货单手动同步
export function GetNewPurchaseRefundOrder(data) {
  return request({
    url: 'Purchase/GetNewPurchaseRefundOrder',
    method: 'get',
    params: data
  })
}

// 退货单推送
const BatchPush = function (data) {
  return request({
    url: 'erp/PurchaseReturn/BatchPush',
    method: 'post',
    data
  })
}

const DelPurchaseReturnById = function (data) {
  return request({
    url: 'erp/PurchaseReturn/DelPurchaseReturnById',
    method: 'post',
    data
  })
}

// 退货单 商品引用查询接口
const GetReturnSkuPageList = function (data) {
  return request({
    url: 'erp/PurchaseReturn/GetReturnSkuPageList',
    method: 'post',
    data
  })
}

export default {
  GetWarehouseList,
  GetPurchaseRefundOrderList,
  GetPurchaseRefundOrderDetailById,
  EditPurchaseRefundOrder,
  GetStockoutPurchaseReturnDetailByNo,
  BatchPush,
  DelPurchaseReturnById,
  GetReturnSkuPageList
}

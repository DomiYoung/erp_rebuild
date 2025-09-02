/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-12-31 16:14:12
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-08-09 12:41:37
 */
import request from '@/utils/request'

// 获取退货申请列表
export function GetRefundApplyList(data) {
  return request({
    url: 'erp/RefundApply/GetRefundApplyList',
    method: 'get',
    params: data
  })
}

// 获取仓库下拉列表
export function GetWXJWWarehouseName(data) {
  return request({
    url: 'erp/Common/GetWXJWWarehouseName',
    method: 'get',
    params: data
  })
}

// 退货详情
export function GetRefundDetail(data) {
  return request({
    url: 'erp/RefundApply/GetRefundDetail',
    method: 'get',
    params: data
  })
}

// 收货详情
export function GetRefundReceiveDetail(data) {
  return request({
    url: 'erp/RefundApply/GetRefundReceiveDetail',
    method: 'get',
    params: data
  })
}

// 旺店通退货入库详情
export function GetWdtRefundStockInDetail(data) {
  return request({
    url: 'erp/RefundApply/GetWdtRefundStockInDetail',
    method: 'get',
    params: data
  })
}

// 操作日志
export function GetRefundApplyChangeRecord(data) {
  return request({
    url: 'erp/RefundApply/GetRefundApplyChangeRecord',
    method: 'get',
    params: data
  })
}

// 手动推送
export function CreateAndPushSaleReturnApplyOrder(data) {
  return request({
    url: '/erp/SaleReturnOrder/CreateAndPushSaleReturnApplyOrder',
    method: 'post',
    data
  })
}

// 仓库下拉
export function GetZtWmsWarehouses(data) {
  return request({
    url: 'erp/Common/GetZtWmsWarehouses',
    method: 'get',
    params: data
  })
}

// 批量改仓
export function BatchCreateSaleReturnApplyOrder(data) {
  return request({
    url: 'erp/SaleReturnOrder/BatchCreateSaleReturnApplyOrder ',
    method: 'post',
    data
  })
}


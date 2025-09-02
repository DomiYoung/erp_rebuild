//
// 代发管理接口

import request from '@/utils/request'
// 获取店铺列表
export function GetAgencyShopListByUser(data) {
  return request({
    url: 'Agency/GetAgencyShopListByUser',
    method: 'get',
    params: data
  })
}
// 获取订单列表
export function GetOrderListByShop(data) {
  return request({
    url: 'Agency/GetOrderListByShop',
    method: 'get',
    params: data
  })
}
// 导出invoice

export function ExportInvoice(data) {
  return request({
    url: 'Agency/ExportInvoice',
    method: 'get',
    params: data
  })
}
// 导出
export function ExportOrderList(data) {
  return request({
    url: 'Agency/ExportOrderList',
    method: 'get',
    params: data
  })
}
// 获取售后单列表
export function GetServiceListByCondition(data) {
  return request({
    url: 'Agency/GetServiceListByCondition',
    method: 'get',
    params: data
  })
}
// 获取售后单详情
export function GetServiceDetail(data) {
  return request({
    url: 'Agency/GetServiceDetail',
    method: 'get',
    params: data
  })
}
// 计算
export function ApplyAmountCalc(data) {
  return request({
    url: 'Agency/ApplyAmountCalc',
    method: 'post',
    data: data
  })
}
// 保存售后单
export function SaveAfterService(data) {
  return request({
    url: 'Agency/SaveAfterService',
    method: 'post',
    data: data
  })
}
// 获取月结账单
export function GetStatementListByCondition(data) {
  return request({
    url: 'Agency/GetStatementListByCondition',
    method: 'get',
    params: data
  })
}
// 上传开票信息
export function UploadInvoice(data) {
  return request({
    url: 'Agency/UploadInvoice',
    method: 'post',
    data: data
  })
}
// 确认扣点
export function ConfirmDeductionPoint(data) {
  return request({
    url: 'Agency/ConfirmDeductionPoint ',
    method: 'post',
    data: data
  })
}

// 获取提现审批记录
export function GetWithdrawalApprovalRecord(data) {
  return request({
    url: 'withdrawal/GetWithdrawalApprovalRecord',
    method: 'get',
    params: data
  })
}
// 代发账务月结账单导出
export function ExportStatementListByCondition(data) {
  return request({
    url: 'Agency/ExportStatementListByCondition',
    method: 'get',
    params: data
  })
}
// 代发账务批量导出当前列表账单
export function ExportMultiSettlementInZip(data) {
  return request({
    url: 'Agency/ExportMultiSettlementInZip',
    method: 'get',
    params: data
  })
}
// 月度账务列表

import request from '@/utils/request'

// 样品订单list
export function GetSpecimenSettlement(data) {
  return request({
    url: 'ShopSettlementSpecimen/GetSpecimenSettlement',
    method: 'get',
    params: data
  })
}

// 同步
export function SpecimenSettlementSync(data) {
  return request({
    url: 'ShopSettlementSpecimen/SpecimenSettlementSync',
    method: 'post',
    data
  })
}

// 操作
export function UpdateSpecimenSettlement(data) {
  return request({
    url: 'ShopSettlementSpecimen/UpdateSpecimenSettlement',
    method: 'post',
    data
  })
}

// 结算状态
export function QueryCloseState(data) {
  return request({
    url: 'ShopSettlementSpecimen/QueryCloseState',
    method: 'get',
    params: data
  })
}

// 详情
export function QuerySpecimenSettlement(data) {
  return request({
    url: 'ShopSettlementSpecimen/QuerySpecimenSettlement',
    method: 'get',
    params: data
  })
}

// 指定商品结算
export function UpdateSettleAccounts(data) {
  return request({
    url: 'ShopSettlementSpecimen/UpdateSettleAccounts',
    method: 'post',
    data
  })
}

// 审核结算配置
export function AuditSettlementConfiguration(data) {
  return request({
    url: 'Settlement/AuditSettlementConfiguration',
    method: 'post',
    data
  })
}

//  样品冲销
export function Recalculation(data) {
  return request({
    url: 'ShopSettlementSpecimen/Recalculation',
    method: 'post',
    data
  })
}

// 审核结算配置
export function GetAuditSettlementConfig(data) {
  return request({
    url: 'Settlement/GetAuditSettlementConfig',
    method: 'get',
    params: data
  })
}

// 月度账务-账单详情
export function GetReportView(data) {
  return request({
    url: 'Settlement/GetReportView',
    method: 'get',
    params: data
  })
}

// 确定为最终版本
export function EnsureFinalVersion(data) {
  return request({
    url: 'Settlement/EnsureFinalVersion',
    method: 'post',
    data: data
  })
}

// 提交规则审核
export function SubmissionRuleApplication(data) {
  return request({
    url: 'Settlement/SubmissionRuleApplication',
    method: 'post',
    data: data
  })
}

// 生成结算单
export function CreateSettleMonthlyBills(data) {
  return request({
    url: 'Settlement/CreateSettleMonthlyBills',
    method: 'post',
    data
  })
}

// 保存并重新生成结算单
export function SaveAndGenerateSettlemenBills(data) {
  return request({
    url: 'CshopClearingConfig/SaveAndGenerateSettlemenBills',
    method: 'post',
    data
  })
}

// 下载
export function ExportSpecimenSettlement(data) {
  return request({
    url: 'ShopSettlementSpecimen/ExportSpecimenSettlement',
    method: 'get',
    params: data
  })
}

// 最终版本下拉数据
export function GetOrderSettleList(data) {
  return request({
    url: 'Settlement/GetOrderSettleList',
    method: 'get',
    params: data
  })
}
// 确定最终版本
export function ConfirmFinalVersion(data) {
  return request({
    url: 'Settlement/ConfirmFinalVersion',
    method: 'post',
    data
  })
}

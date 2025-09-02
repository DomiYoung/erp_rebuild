/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-06-07 14:45:03
 * @LastEditors: WangQi
 * @LastEditTime: 2023-06-29 15:54:03
 */
import request from '@/utils/request'
// 生成结算单
const CreateSettlementSheet = function (data) {
  return request({
    url: 'hr/AdSettlement/CreateSettlementSheet',
    method: 'post',
    data: data
  })
}
// 下载账单
const ExportSettlementExcel = function (data) {
  return request({
    url: 'hr/AdSettlement/ExportSettlementExcel',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}
// 发送账单列表
const GetSendEmailDatas = function (data) {
  return request({
    url: 'hr/AdSettlement/GetSendEmailDatas',
    method: 'get',
    params: data
  })
}
// 确认发送账单
const SendAdSettlementEmail = function (data) {
  return request({
    url: 'hr/AdSettlement/SendAdSettlementEmail',
    method: 'post',
    data: data
  })
}
// 批量删除
const DelSettlement = function (data) {
  return request({
    url: 'hr/AdSettlement/DelSettlement',
    method: 'post',
    data: data
  })
}
// 批量下载
const ExportSettlementBiz = function (data) {
  return request({
    url: 'hr/AdSettlement/ExportSettlementBiz',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}
// 反审核
const CounterAuditHrSettlement = function (data) {
  return request({
    url: 'hr/AdSettlement/CounterAuditHrSettlement',
    method: 'post',
    data: data
  })
}
// 广告结算单详情修改明细备注
const EditFinanceRemark = function (data) {
  return request({
    url: 'hr/AdSettlement/EditFinanceRemark',
    method: 'post',
    data: data
  })
}

export default {
  CreateSettlementSheet,
  ExportSettlementExcel,
  GetSendEmailDatas,
  SendAdSettlementEmail,
  DelSettlement,
  ExportSettlementBiz,
  CounterAuditHrSettlement,
  EditFinanceRemark
}

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-03-22 19:29:39
 * @LastEditors: WangQi
 * @LastEditTime: 2021-04-19 10:14:27
 */

import request from '@/utils/request'

// 查询供应商信用票列表
const GetCreditNoteList = function(data) {
  return request({
    url: 'Purchase/GetCreditNoteList',
    method: 'get',
    params: data
  })
}
// 查询供应商信用票使用流水列表
const GetCreditChangeRecord = function(data) {
  return request({
    url: 'Purchase/GetCreditChangeRecord',
    method: 'get',
    params: data
  })
}
//  获取信用票详情
const GetCreditNoteInfo = function(data) {
  return request({
    url: 'Purchase/GetCreditNoteInfo',
    method: 'get',
    params: data
  })
}

// 信用票编辑
const CreditNoteEdit = function(data) {
  return request({
    url: 'Purchase/CreditNoteEdit',
    method: 'post',
    data: data
  })
}
// 引用采购退货单
const QuotePurchaseRefundOrder = function(data) {
  return request({
    url: 'Purchase/QuotePurchaseRefundOrder',
    method: 'get',
    params: data
  })
}
// 信用票审批
const ApprovalCreditNote = function(data) {
  return request({
    url: 'Purchase/ApprovalCreditNote',
    method: 'post',
    data: data
  })
}
const ExportCreditNoteListDetailPageList = function(data) {
  return request({
    url: 'Purchase/ExportCreditNoteListDetailPageList',
    method: 'get',
    params: data
  })
}
// 信用票作废
const DeletedCreditNote = function(data) {
  return request({
    url: 'Purchase/DeletedCreditNote',
    method: 'post',
    data: data
  })
}
export default {
  GetCreditChangeRecord,
  QuotePurchaseRefundOrder,
  GetCreditNoteInfo,
  GetCreditNoteList,
  CreditNoteEdit,
  ApprovalCreditNote,
  DeletedCreditNote,
  ExportCreditNoteListDetailPageList
}

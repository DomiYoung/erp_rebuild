/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-01-19 16:21:55
 * @LastEditors: WangQi
 * @LastEditTime: 2021-09-13 10:51:37
 */
import request from '@/utils/request'

// 查询采购对账单列表
const GetCheckOrderPage = function(data) {
  return request({
    url: 'Purchase/GetCheckOrderPage',
    method: 'get',
    params: data
  })
}
// 导出采购对账单明细(列表)
const ExportCheckDetailList = function(data) {
  return request({
    url: 'Purchase/ExportCheckDetailList',
    method: 'get',
    params: data
  })
}
// 查看采购对账单单详情
const GetPurchaseCheckOrderById = function(data) {
  return request({
    url: 'Purchase/GetPurchaseCheckOrderById',
    method: 'get',
    params: data
  })
}
// 导出对账单详情(单个)
const ExportCheckDetail = function(data) {
  return request({
    url: 'Purchase/ExportCheckDetail',
    method: 'get',
    params: data
  })
}
// 新建采购对账单
const SavePurchaseCheckOrder = function(data) {
  return request({
    url: 'Purchase/SavePurchaseCheckOrder',
    method: 'post',
    data: data
  })
}
// 引用采购单
const GetPurchaseDetailPageListByNo = function(data) {
  return request({
    url: 'Purchase/GetPurchaseDetailPageListByNo',
    method: 'post',
    data: data
  })
}
// 新建
const GetPurchaseCheckInfoByIdForCreateCheck = function(data) {
  return request({
    url: 'Purchase/GetPurchaseCheckInfoByIdForCreateCheck',
    method: 'get',
    params: data
  })
}
// 采购对账单提交审批
const SubmitPurchaseCheck = function(data) {
  return request({
    url: 'Purchase/SubmitPurchaseCheck',
    method: 'post',
    data: data
  })
}

// 采购对账单审批通过
const ApprovalPurchaseCheck = function(data) {
  return request({
    url: 'Purchase/ApprovalPurchaseCheck',
    method: 'post',
    data: data
  })
}
// 采购对账单作废
const NullifyPurchaseCheck = function(data) {
  return request({
    url: 'Purchase/NullifyPurchaseCheck',
    method: 'post',
    data: data
  })
}
// 撤销RevokePurchaseCheck
const RevokePurchaseCheck = function(data) {
  return request({
    url: 'Purchase/RevokePurchaseCheck',
    method: 'post',
    data: data
  })
}
// 驳回
const OverrulePurchaseCheck = function(data) {
  return request({
    url: 'Purchase/OverrulePurchaseCheck',
    method: 'post',
    data: data
  })
}

// 流水GetVerificationRecordFromRequestByDetial
const GetVerificationRecordFromRequestByDetial = function(data) {
  return request({
    url: 'Purchase/GetVerificationRecordFromRequestByDetial',
    method: 'post',
    data: data
  })
}

// 查询采购出入单明细
const GetPurchaseCheckStockDetail = function(data) {
  return request({
    url: 'Purchase/GetPurchaseCheckStockDetail',
    method: 'get',
    params: data
  })
}
export default {
  RevokePurchaseCheck,
  OverrulePurchaseCheck,
  NullifyPurchaseCheck,
  ApprovalPurchaseCheck,
  SubmitPurchaseCheck,
  GetCheckOrderPage,
  GetPurchaseCheckOrderById,
  SavePurchaseCheckOrder,
  GetPurchaseDetailPageListByNo,
  GetPurchaseCheckInfoByIdForCreateCheck,
  GetVerificationRecordFromRequestByDetial,
  ExportCheckDetailList,
  ExportCheckDetail,
  GetPurchaseCheckStockDetail
}

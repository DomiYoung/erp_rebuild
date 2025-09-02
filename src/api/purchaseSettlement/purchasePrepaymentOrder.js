/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-03-15 17:10:47
 * @LastEditors: WangQi
 * @LastEditTime: 2021-09-08 15:09:00
 */
import request from '@/utils/request'

// 创建采购预付申请单
const GetPurchaseOrderDetailByIdForCreatePrepayment = function(data) {
  return request({
    url: 'Purchase/GetPurchaseOrderDetailByIdForCreatePrepayment',
    method: 'get',
    params: data
  })
}
// 查看采购预付申请单详情
const GetPurchasePrepaymentDetailById = function(data) {
  return request({
    url: 'Purchase/GetPurchasePrepaymentDetailById',
    method: 'get',
    params: data
  })
}
// 查看采购预付申请单详情-使用流水
const PrepayRecord = function(data) {
  return request({
    url: 'Purchase/PrepayRecord',
    method: 'get',
    params: data
  })
}
// 预付单待核销或部分核销的状态可以转Credit Note
const SetPrepaymentCredit = function(data) {
  return request({
    url: 'Purchase/SetPrepaymentCredit',
    method: 'post',
    data: data
  })
}
// 保存采购预付申请单
const SavePurchasePrepayment = function(data) {
  return request({
    url: 'Purchase/SavePurchasePrepayment',
    method: 'post',
    data: data
  })
}
// 查询采购预付申请单列表
const GetPurchasePrepaymentList = function(data) {
  return request({
    url: 'Purchase/GetPurchasePrepaymentList',
    method: 'get',
    params: data
  })
}
// 导出搜索结果明细
const ExportPrepayDetailList = function(data) {
  return request({
    url: 'Purchase/ExportPrepayDetailList',
    method: 'get',
    params: data
  })
}
// 详情内引用采购单查询列表
const GetPurchaseOrderListByPurchaseNos = function(data) {
  return request({
    url: 'Purchase/GetPurchaseOrderListByPurchaseNos',
    method: 'get',
    params: data
  })
}
// 详情内鼠标移动到已申请预付金额,显示相关详请
const GetPurchasePrepaymentDetailListByOriNo = function(data) {
  return request({
    url: 'Purchase/GetPurchasePrepaymentDetailListByOriNo',
    method: 'get',
    params: data
  })
}
// 提交审批
const SubmitPurchasePrepayment = function(data) {
  return request({
    url: 'Purchase/SubmitPurchasePrepayment',
    method: 'post',
    data: data
  })
}
// 撤销审批
const RevokePurchasePrepayment = function(data) {
  return request({
    url: 'Purchase/RevokePurchasePrepayment',
    method: 'post',
    data: data
  })
}

// 同意审批
const ApprovalPurchasePrepayment = function(data) {
  return request({
    url: 'Purchase/ApprovalPurchasePrepayment',
    method: 'post',
    data: data
  })
}
// 驳回审批
const OverrulePurchasePrepayment = function(data) {
  return request({
    url: 'Purchase/OverrulePurchasePrepayment',
    method: 'post',
    data: data
  })
}

// 作废
const NullifyPurchasePrepayment = function(data) {
  return request({
    url: 'Purchase/NullifyPurchasePrepayment',
    method: 'post',
    data: data
  })
}
// 导出
const ExportPrepayOrder = function(data) {
  return request({
    url: 'Purchase/ExportPrepayOrder',
    method: 'get',
    params: data
  })
}
export default {
  GetPurchaseOrderDetailByIdForCreatePrepayment,
  SavePurchasePrepayment,
  GetPurchasePrepaymentList,
  GetPurchaseOrderListByPurchaseNos,
  GetPurchasePrepaymentDetailById,
  PrepayRecord,
  SetPrepaymentCredit,
  GetPurchasePrepaymentDetailListByOriNo,
  SubmitPurchasePrepayment,
  RevokePurchasePrepayment,
  ApprovalPurchasePrepayment,
  OverrulePurchasePrepayment,
  NullifyPurchasePrepayment,
  ExportPrepayOrder,
  ExportPrepayDetailList
}

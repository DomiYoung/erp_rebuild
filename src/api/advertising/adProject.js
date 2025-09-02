/*
 * @Descripttion: 广告项目
 * @Author: etong
 * @Date: 2022-04-18 20:46:11
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-03 14:34:40
 */
import request from '@/utils/request'
// 获取费用单供应商下拉框
const GetExpendSupplierList = function(data) {
  return request({
    url: 'hr/AdPromoteExpendDetail/GetExpendSupplierList',
    method: 'get',
    params: data
  })
}
// 费用支出单计算金额
const ExpendNumerationAmount = function(data) {
  return request({
    url: 'hr/AdPromoteExpendDetail/ExpendNumerationAmount',
    method: 'post',
    data: data
  })
}
// 删除明细
const DelPromoteIncomeById = function(data) {
  return request({
    url: 'hr/AdPromoteIncomeDetail/DelPromoteIncomeById',
    method: 'post',
    data: data
  })
}

// 删除支出明细
const DelPromoteExpendById = function(data) {
  return request({
    url: 'hr/AdPromoteExpendDetail/DelPromoteExpendById',
    method: 'post',
    data: data
  })
}
// 获取分摊单号下拉列表
const GetShareExpendNoList = function(data) {
  return request({
    url: 'hr/AdPromoteExpendDetail/GetShareExpendNoList',
    method: 'get',
    params: data
  })
}
// 验证合同号
const CheckContractNoStatus = function(data) {
  return request({
    url: 'hr/AdProject/CheckContractNoStatus',
    method: 'post',
    data: data
  })
}
// 获取红人经纪约合同号
const GetHrKOlContractNo = function(data) {
  return request({
    url: 'hr/AdPromoteExpendDetail/GetHrKOlContractNo',
    method: 'get',
    params: data
  })
}
// 获取底部金额合计
const GetPromoteTotalAmount = function(data) {
  return request({
    url: 'hr/AdPromoteIncomeDetail/GetPromoteTotalAmount',
    method: 'get',
    params: data
  })
}

// 标记已收款
const SetVendorPryStatus = function (data) {
  return request({
    url: "hr/AdFinanceDetail/SetVendorPayStatus",
    method: "post",
    data: data
  });
}

// 获取收款/付款详情
const GetAdPayMentRecordByNo = function(data) {
  return request({
    url: 'hr/CustomPaymentRecord/GetAdPayMentRecordByNo',
    method: 'get',
    params: data
  })
}
// 指定结算账期
const SetSettlementDate = function(data) {
  return request({
    url: 'hr/AdPromoteIncomeDetail/SetSettlementDate',
    method: 'post',
    data: data
  })
}
// 获取开票抬头信息接口
const GetInvoiceCustomerInfoByHeadName = function(data) {
  return request({
    url: 'hr//AdFinanceDetail/GetInvoiceCustomerInfoByHeadName',
    method: 'post',
    data: data
  })
}
// 广告商申请开票
const AddInvoiceToHrOwner = function(data) {
  return request({
    url: 'hr//AdFinanceDetail/AddInvoiceToHrOwner',
    method: 'post',
    data: data
  })
}
// 校验广告项目是否存在重复
const CheckAdProjectRepeat = function(data) {
  return request({
    url: 'hr/AdProject/CheckAdProjectRepeat',
    method: 'post',
    data: data
  })
}
// 广告验收列表返审核
const DeApproval = function(data) {
  return request({
    url: 'hr/AdAcceptance/DeApproval',
    method: 'post',
    data: data
  })
}
// 广告红人发票
const InvpiceDeApproval = function(data) {
  return request({
    url: 'hr/AdSettlementInvoice/DeApproval',
    method: 'post',
    data: data
  })
}
// 获取字段禁用类型
const GetAdDisabledFieldType = function(data) {
  return request({
    url: 'hr/AdPromote/GetAdDisabledFieldType',
    method: 'post',
    data: data
  })
}
export default {
  GetExpendSupplierList,
  ExpendNumerationAmount,
  DelPromoteIncomeById,
  DelPromoteExpendById,
  GetHrKOlContractNo,
  GetPromoteTotalAmount,
  GetShareExpendNoList,
  CheckContractNoStatus,
  SetVendorPryStatus,
  GetAdPayMentRecordByNo,
  SetSettlementDate,
  GetInvoiceCustomerInfoByHeadName,
  AddInvoiceToHrOwner,
  CheckAdProjectRepeat,
  DeApproval,
  InvpiceDeApproval,
  GetAdDisabledFieldType
}

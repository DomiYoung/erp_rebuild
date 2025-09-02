// 发票管理
import request from '@/utils/request'

// 申请开票
export function AddInvoiceToCustomer(data) {
  return request({
    url: 'invoice/Invoice/AddInvoiceToCustomer',
    method: 'post',
    data: data
  })
}

// 发票红冲
export function RedPushInvoiceByArtificial(data) {
  return request({
    url: 'invoice/Invoice/RedPushInvoiceByArtificial',
    method: 'post',
    data: data
  })
}

// 校验订单是否可以开发票
export function CheckTradeStatus(data) {
  return request({
    url: 'invoice/Invoice/CheckTradeStatus',
    method: 'post',
    data: data
  })
}

// 校验是否可以红冲
export function CheckCanRedRush(data) {
  return request({
    url: 'invoice/Invoice/CheckCanRedRush',
    method: 'post',
    data: data
  })
}

// 电子发票列表
export function GetElectronInvoiceToCustomer(data) {
  return request({
    url: 'InvoiceManagement/GetElectronInvoiceToCustomer',
    method: 'get',
    params: data
  })
}

// invoice类型列表
export function GetInvoiceForm(data) {
  return request({
    url: 'InvoiceManagement/GetInvoiceForm',
    method: 'get',
    params: data
  })
}

// 纸质发票业务列表
export function GetPaperInvoiceToCustomer(data) {
  return request({
    url: 'InvoiceManagement/GetPaperInvoiceToCustomer',
    method: 'get',
    params: data
  })
}

// 催票
export function RushInvoice(data) {
  return request({
    url: 'InvoiceManagement/RushInvoice',
    method: 'post',
    data: data
  })
}

// 删除发票信息
export function DeleteInvoice(data) {
  return request({
    url: 'InvoiceManagement/DeleteInvoice',
    method: 'post',
    data: data
  })
}

// 寄发票
export function MailInvoice(data) {
  return request({
    url: 'InvoiceManagement/MailInvoice',
    method: 'post',
    data: data
  })
}

// 编辑发票快递信息
export function EditMailInvoice(data) {
  return request({
    url: 'InvoiceManagement/EditMailInvoice',
    method: 'post',
    data: data
  })
}

// 编辑发票信息
export function EditInvoice(data) {
  return request({
    url: 'InvoiceManagement/EditInvoice',
    method: 'post',
    data: data
  })
}

// 设置发票已取
export function SetAlreadyGetInvoice(data) {
  return request({
    url: 'InvoiceManagement/SetAlreadyGetInvoice',
    method: 'post',
    data: data
  })
}

// 驳回发票申请
export function RejectInvoice(data) {
  return request({
    url: 'InvoiceManagement/RejectInvoice',
    method: 'post',
    data: data
  })
}

// 设置已开票
export function OpenInvoice(data) {
  return request({
    url: 'InvoiceManagement/OpenInvoice',
    method: 'post',
    data: data
  })
}

// 柱状图
export function GetInvoiceTrendChart(data) {
  return request({
    url: 'InvoiceManagement/GetInvoiceTrendChart',
    method: 'get',
    params: data
  })
}
// 校验是否能开票
export function CheckHrTradeStatus(data) {
  return request({
    url: 'InvoiceManagement/CheckHrTradeStatus',
    method: 'post',
    data: data
  })
}
// 新增开票信息
export function AddInvoiceToHrOwner(data) {
  return request({
    url: 'InvoiceManagement/AddInvoiceToHrOwner',
    method: 'post',
    data: data
  })
}

// 校验推广号红人信息是否可以开发票
export function CheckHrInfo(data) {
  return request({
    url: 'InvoiceManagement/CheckHrInfo',
    method: 'post',
    data: data
  })
}

// 红人开票
export function AddInvoiceToHr(data) {
  return request({
    url: 'InvoiceManagement/AddInvoiceToHr',
    method: 'post',
    data: data
  })
}

// 红人进项发票列表
export function GetIncomeInvoice(data) {
  return request({
    url: 'InvoiceManagement/GetIncomeInvoice',
    method: 'get',
    params: data
  })
}

// 归档红人进项发票
export function SetHrIncomeInvoiceFileIn(data) {
  return request({
    url: 'InvoiceManagement/SetHrIncomeInvoiceFileIn',
    method: 'post',
    data: data
  })
}

// 驳回红人进项发票
export function RejectHrIncomeInvoice(data) {
  return request({
    url: 'InvoiceManagement/RejectHrIncomeInvoice',
    method: 'post',
    data: data
  })
}

// 红人基础信息页面获取开票详情
export function GetHrOrganInvoiceInfo(data) {
  return request({
    url: 'InvoiceManagement/GetHrOrganInvoiceInfo',
    method: 'get',
    params: data
  })
}

// 红人发票 获取上一次填写的发票内容
export function GetInvoiceCustomerInfoByHeadName(data) {
  return request({
    url: 'InvoiceManagement/GetInvoiceCustomerInfoByHeadName',
    method: 'get',
    params: data
  })
}

// 代发账务中 提交审核 提交发票
export function UploadWithdrawalInvoice(data) {
  return request({
    url: 'withdrawal/UploadWithdrawalInvoice',
    method: 'post',
    data: data
  })
}

// 代发账务中 提交审核 提交发票
export function GetWithdrawalInvoice(data) {
  return request({
    url: 'withdrawal/GetWithdrawalInvoice',
    method: 'get',
    params: data
  })
}

// 退票页面list
export function GetReturnInvoice(data) {
  return request({
    url: 'InvoiceManagement/GetReturnInvoice',
    method: 'get',
    params: data
  })
}

// 源单类型/操作状态下拉
export function GetSourceOrderType(data) {
  return request({
    url: 'InvoiceManagement/GetSourceOrderType',
    method: 'get',
    params: data
  })
}

// 退票详情
export function GetInvoiceDetails(data) {
  return request({
    url: 'InvoiceManagement/GetInvoiceDetails',
    method: 'get',
    params: data
  })
}

// 红票-撤回
export function SetCancelInvoice(data) {
  return request({
    url: 'InvoiceManagement/SetCancelInvoice',
    method: 'post',
    data: data
  })
}

// 红票-作废
export function SetInvalidInvoice(data) {
  return request({
    url: 'InvoiceManagement/SetInvalidInvoice',
    method: 'post',
    data: data
  })
}

// 红票-设置已取
export function SetAlreadyGetRedInvoice(data) {
  return request({
    url: 'InvoiceManagement/SetAlreadyGetRedInvoice',
    method: 'post',
    data: data
  })
}

// 红票-红冲
export function SetRedPunch(data) {
  return request({
    url: 'InvoiceManagement/SetRedPunch',
    method: 'post',
    data: data
  })
}

// 查询发票号，发票代码list
export function GetinvoiceCodeByInvoiceId(data) {
  return request({
    url: 'InvoiceManagement/GetinvoiceCodeByInvoiceId',
    method: 'get',
    params: data
  })
}

// 红冲-填写单号
export function MailRedInvoice(data) {
  return request({
    url: 'InvoiceManagement/MailRedInvoice',
    method: 'post',
    data: data
  })
}

// 红冲-修改单号
export function EditMailRedInvoice(data) {
  return request({
    url: 'InvoiceManagement/EditMailRedInvoice',
    method: 'post',
    data: data
  })
}

// 蓝票list
export function GetSalesInvoice(data) {
  return request({
    url: 'InvoiceManagement/GetSalesInvoice',
    method: 'get',
    params: data
  })
}

// 删除发票代码
export function DeleteInvoiceById(data) {
  return request({
    url: 'InvoiceManagement/DeleteInvoiceById',
    method: 'post',
    data: data
  })
}

// 编辑发票代码
export function EditInvoiceCodeById(data) {
  return request({
    url: 'InvoiceManagement/EditInvoiceCodeById',
    method: 'post',
    data: data
  })
}

// 新增发票代码
export function AddInvoiceCodeByInvoiceId(data) {
  return request({
    url: 'InvoiceManagement/AddInvoiceCodeByInvoiceId',
    method: 'post',
    data: data
  })
}

// 修改物流信息
export function EditInvoiceById(data) {
  return request({
    url: 'InvoiceManagement/EditInvoiceById',
    method: 'post',
    data: data
  })
}

// 提交开票
export function RequestInvoice(data) {
  return request({
    url: 'InvoiceManagement/RequestInvoice',
    method: 'post',
    data: data
  })
}

// 作废蓝票
export function VoidInvoiceByIsRefund(data) {
  return request({
    url: 'InvoiceManagement/VoidInvoiceByIsRefund',
    method: 'post',
    data: data
  })
}

// 蓝票-取消
export function CancelInvoice(data) {
  return request({
    url: 'InvoiceManagement/CancelInvoice',
    method: 'post',
    data: data
  })
}

// 红票-附件下载
export function ExportBlueInvoiceCode(data) {
  return request({
    url: 'InvoiceManagement/ExportBlueInvoiceCode',
    method: 'post',
    data
  })
}

// 媒介发票列表
export function GetInvoiceListInfo(data) {
  return request({
    url: 'CelebPromote/GetInvoiceListInfo',
    method: 'get',
    params: data
  })
}

// 媒介发票详情
export function GetInvoiceDetailInfo(data) {
  return request({
    url: 'CelebPromote/GetInvoiceDetailInfo',
    method: 'get',
    params: data
  })
}

// 媒介发票归档
export function InvoiceApprove(data) {
  return request({
    url: 'CelebPromote/InvoiceApprove',
    method: 'post',
    data
  })
}

// 媒介发票驳回
export function InvoiceReject(data) {
  return request({
    url: 'CelebPromote/InvoiceReject',
    method: 'post',
    data
  })
}

// 销项发票导入
export function ImportSalesInvoice(data) {
  return request({
    url: 'InvoiceManagement/ImportSalesInvoice',
    method: 'post',
    data
  })
}

// 反审核
export function TheAduditHrIncomeInvoice(data) {
  return request({
    url: 'InvoiceManagement/TheAduditHrIncomeInvoice',
    method: 'post',
    data
  })
}

// 线下开票
export function AddOfflineInvoice(data) {
  return request({
    url: 'invoice/Invoice/AddOfflineInvoice',
    method: 'post',
    data
  })
}

// 取消线下开票
export function CancelOfflineInvoice(data) {
  return request({
    url: 'InvoiceManagement/CancelOfflineInvoice',
    method: 'post',
    data
  })
}

// 审批通过
export function ApproveFXInvoice(data) {
  return request({
    url: 'InvoiceManagement/ApproveFXInvoice',
    method: 'post',
    data
  })
}

// 获取开票状态
export function QueryInvoiceStatus(data) {
  return request({
    url: 'InvoiceManagement/QueryInvoiceStatus',
    method: 'post',
    data
  })
}

// 刷新状态
export function GetEInvoiceInfo(data) {
  return request({
    url: 'invoice/Invoice/GetEInvoiceInfo',
    method: 'get',
    params: data
  })
}

// 获取发票类型
export function GetInvocieTickets(data) {
  return request({
    url: 'InvoiceManagement/GetInvocieTickets',
    method: 'post',
    data
  })
}

// 发票申请-批量导入
export function ApplyInvocieList(data) {
  return request({
    url: 'invoice/Invoice/ApplyInvocieList',
    method: 'post',
    data
  })
}
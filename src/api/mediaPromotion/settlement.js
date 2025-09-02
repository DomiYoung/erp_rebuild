import request from '@/utils/request'

// 推广结算搜索列表
const GetSettleAccountList = function(data) {
  return request({
    url: 'CelebPromote/GetSettleAccountList',
    method: 'get',
    params: data
  })
}
// 获取付款申请
const GetPaySettleAccountList = function(data) {
  return request({
    url: 'CelebPromote/GetPaySettleAccountList',
    method: 'get',
    params: data
  })
}
// 提交付款申请
const SubmitPaymentInfo = function(data) {
  return request({
    url: 'CelebPromote/SubmitPaymentInfo',
    method: 'post',
    data: data
  })
}
// 获取支付明细接口
const GetAlreadySettlementDetail = function(data) {
  return request({
    url: 'CelebPromote/GetAlreadySettlementDetail',
    method: 'get',
    params: data
  })
}
// 关联发票
const GetInvoiceRelData = function(data) {
  return request({
    url: 'CelebPromote/GetInvoiceRelData',
    method: 'get',
    params: data
  })
}
// 新增发票
const UploadInputInvoice = function(data) {
  return request({
    url: 'InvoiceManagement/UploadInputInvoice',
    method: 'post',
    data: data
  })
}
// 发票详情上半部分发票部分
const ShowInputInvoiceDetail = function(data) {
  return request({
    url: 'InvoiceManagement/ShowInputInvoiceDetail',
    method: 'get',
    params: data
  })
}
// 发票详情下半部分关联推广部分
const GetInvoiceReledPackage = function(data) {
  return request({
    url: 'CelebPromote/GetInvoiceReledPackage',
    method: 'get',
    params: data
  })
}
// 关联发票保存
const RelInvoiceToPromote = function(data) {
  return request({
    url: 'CelebPromote/RelInvoiceToPromote',
    method: 'post',
    data: data
  })
}
// 推广结算导出
const ExportCelebSettlementData = function(data) {
  return request({
    url: 'CelebPromote/ExportCelebSettlementData',
    method: 'get',
    params: data
  })
}

// 查询确认红人收款信息
const GetCelebrityReceivables = function(data) {
  return request({
    url: 'CelebPromote/GetCelebrityReceivables',
    method: 'get',
    params: data
  })
}

// 获取平台账户名
const GetHrOrganPlatform = function(data) {
  return request({
    url: 'CelebPromote/GetHrOrganPlatform',
    method: 'get',
    params: data
  })
}

export default {
  GetSettleAccountList,
  GetPaySettleAccountList,
  SubmitPaymentInfo,
  GetAlreadySettlementDetail,
  GetInvoiceRelData,
  UploadInputInvoice,
  ShowInputInvoiceDetail,
  GetInvoiceReledPackage,
  RelInvoiceToPromote,
  ExportCelebSettlementData,
  GetCelebrityReceivables,
  GetHrOrganPlatform
}

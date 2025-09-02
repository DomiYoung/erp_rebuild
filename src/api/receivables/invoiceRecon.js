import request from '@/utils/request'

// 无需关联[是否关联业务=“否”]or[关联方式=手工]的发票行
export function UpdateInvoiceUnRelatedBusiness(params) {
  return request({
    url: '/nc/InvoiceRecon/UpdateInvoiceUnRelatedBusiness',
    method: 'post',
    data: params
  })
}

// 发票对账手工匹配 -保存
export function ManualMatchData(params) {
  return request({
    url: '/nc/InvoiceRecon/ManualMatchData',
    method: 'post',
    data: params
  })
}

// 推送发票到NC
export function PushToBInvoiceToNc(params) {
  return request({
    url: '/nc/InvoiceRecon/PushToBInvoiceToNc',
    method: 'post',
    data: params
  })
}

// 销项对账明细-推送TOC已对账发票
export function PushToCInvoiceToNc(params) {
  return request({
    url: '/nc/InvoiceRecon/PushToCInvoiceToNc',
    method: 'post',
    data: params
  })
}

// 销项对账明细-推送TOB 未结算TK单跟踪
export function PushToBSettleInvoiceToNc(params) {
  return request({
    url: '/nc/InvoiceRecon/PushToBSettleInvoiceToNc',
    method: 'post',
    data: params
  })
}

import request from '@/utils/request'

// 更改发票状态

export function ChangeInvoiceStatus(data) {
  return request({
    url: 'nc/InvoiceCheck/ChangeInvoiceStatus',
    method: 'post',
    data: data
  })
}

// 发票核对

export function InvoiceCheckProcess(data) {
  return request({
    url: 'nc/InvoiceCheck/InvoiceCheckProcess',
    method: 'post',
    data: data
  })
}

// 刷新数据
export function TradeInvoiceCheckProcess(data) {
  return request({
    url: 'nc/InvoiceCheck/TradeInvoiceCheckProcess',
    method: 'post',
    data: data
  })
}

// 更改明细列表的状态
export function ChangeTradeInvoiceStatus(data) {
  return request({
    url: 'nc/InvoiceCheck/ChangeTradeInvoiceStatus',
    method: 'post',
    data: data
  })
}

// 发票合并
export function MergeInvoice(data) {
  return request({
    url: 'nc/InvoiceCheck/MergeInvoice',
    method: 'post',
    data: data
  })
}

// 发票解析
export function ParseInvoice(data) {
  return request({
    url: 'nc/InvoiceCheck/ParseInvoice',
    method: 'post',
    data: data
  })
}

// 购买方下拉框
export function GetCustomerCodeList(data) {
  return request({
    url: 'nc/InvoiceCheck/GetCustomerCodeList',
    method: 'get',
    params: data
  })
}

// 店铺下拉框
export function GetShopList(data) {
  return request({
    url: 'nc/InvoiceCheck/GetShopList',
    method: 'get',
    params: data
  })
}

// 手动生成应收单
export function CreateHandReceivable(data) {
  return request({
    url: 'nc/InvoiceCheck/CreateHandReceivable',
    method: 'post',
    data: data
  })
}


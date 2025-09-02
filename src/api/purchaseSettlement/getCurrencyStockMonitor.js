import request from '@/utils/request'

// 查询通货库存展望表列表
const GetCurrencyStockMonitor = function(data) {
  return request({
    url: 'erp/CurrencyPurchase/GetCurrencyStockMonitor',
    method: 'post',
    data
  })
}

// 查询采购申请执行监控列表
const GetCurrencyPurchasePlanMonitor = function(data) {
  return request({
    url: 'erp/CurrencyPurchase/GetCurrencyPurchasePlanMonitor',
    method: 'post',
    data
  })
}

// 修改原因
const SetCurrencyArchiveReason = function(data) {
  return request({
    url: 'erp/CurrencyPurchase/SetCurrencyArchiveReason',
    method: 'post',
    data
  })
}

export default {
  GetCurrencyStockMonitor,
  GetCurrencyPurchasePlanMonitor,
  SetCurrencyArchiveReason
}

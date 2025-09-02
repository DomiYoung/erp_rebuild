// 样品下单

import request from '@/utils/request'
// 获取仓库
export function GetBigWareHourseList(data) {
  return request({
    url: 'GoodsSampleNew/GetBigWareHourseList',
    method: 'get',
    params: data
  })
}
// 获取样品下单商品列表
export function GetBigWareHourseProductForSampleOrder(data) {
  return request({
    url: 'GoodsSampleNew/GetBigWareHourseProductForSampleOrder',
    method: 'post',
    data: data
  })
}
// 获取收件人列表
export function GetAddresses(data) {
  return request({
    url: 'GoodsSampleNew/GetAddressesForOak',
    method: 'post',
    data: data
  })
}
// 获取收件人详情
export function GetAddressDetail(data) {
  return request({
    url: 'GoodsSample/GetAddressDetail',
    method: 'get',
    params: data
  })
}
// 下单
export function SaveOrderForOak(data) {
  return request({
    url: 'GoodsSampleNew/SaveOrderForOak',
    method: 'post',
    data: data
  })
}
// 订单列表
export function GetSampleOrders(data) {
  return request({
    url: 'GoodsSample/GetSampleOrdersForOak',
    method: 'get',
    params: data
  })
}

// 样品下单订单列表（新）
export function GetGoodsSampleTradesList(data) {
  return request({
    url: 'GoodsSampleNew/GetGoodsSampleTradesList',
    method: 'get',
    params: data
  })
}

// 订单详情

export function GetPromotionDetailPageTurning(data) {
  return request({
    url: 'GoodsSampleNew/GetPromotionDetailPageTurning',
    method: 'get',
    params: data
  })
}
// 付款
export function AliOrderPayForOak(data) {
  return request({
    url: 'GoodsSampleNew/AliOrderPayForOak',
    method: 'get',
    params: data
  })
}
// 下载
export function CreateInvoice(data) {
  return request({
    url: 'GoodsSample/CreateInvoice',
    method: 'get',
    params: data
  })
}
// 审核
export function AuditOrderForOak(data) {
  return request({
    url: 'GoodsSample/AuditOrderForOak',
    method: 'post',
    data: data
  })
}
// 批量审核
export function AuditOrdersForOak(data) {
  return request({
    url: 'GoodsSample/AuditOrdersForOak',
    method: 'post',
    data: data
  })
}
// 获取批发列表
export function GetWholeSalesNicks(data) {
  return request({
    url: 'GoodsSampleNew/GetWholeSalesNicks',
    method: 'get',
    params: data
  })
}

// 获取代发店铺列表
export function GetDfShops(data) {
  return request({
    url: 'GoodsSample/GetDfShops',
    method: 'get',
    params: data
  })
}

// 获取网红
export function GetWh(data) {
  return request({
    url: 'GoodsSampleNew/GetWh',
    method: 'get',
    params: data
  })
}
// 获取统计列表
export function GetGoodsSampleStatistics(data) {
  return request({
    url: 'GoodsSample/GetGoodsSampleStatistics',
    method: 'get',
    params: data
  })
}

// 获取统计列表(其他)
export function GetOthersStatistics(data) {
  return request({
    url: 'GoodsSample/GetOthersStatistics',
    method: 'get',
    params: data
  })
}

// 获取审核人信息
export function GetAuditors(data) {
  return request({
    url: 'GoodsSampleNew/GetAuditors',
    method: 'get',
    params: data
  })
}
// 获取平台
export function GetPlatform(data) {
  return request({
    url: 'GoodsSample/GetPlatform',
    method: 'get',
    params: data
  })
}

// 导出
export function ExportBigWareHourseProductForSampleOrder(data) {
  return request({
    url: 'GoodsSampleNew/ExportBigWareHourseProductForSampleOrder',
    method: 'get',
    params: data
  })
}
// 导入
export function ImportGoodsSampleOrder(data) {
  return request({
    url: 'GoodsSampleNew/ImportGoodsSampleOrder',
    method: 'post',
    data: data
  })
}
// 合计
export function GetTotalGooddsSampleStatistics(data) {
  return request({
    url: 'GoodsSample/GetTotalGooddsSampleStatistics',
    method: 'get',
    params: data
  })
}

export function GetShopClientShowPermissions(data) {
  return request({
    url: 'GoodsSampleNew/GetShopClientShowPermissions',
    method: 'get',
    params: data
  })
}

/**
 * @description: 下单部门用途配置列表
 * @param {*} data
 * @return {*}
 */
export function GetUseList(data) {
  return request({
    url: 'GoodsSampleNew/GetUseList',
    method: 'get',
    params: data
  })
}

// 同意审核
export function ApprovalGoodsSampleTrade(data) {
  return request({
    url: 'GoodsSampleNew/ApprovalGoodsSampleTrade',
    method: 'post',
    data: data
  })
}

// 驳回审核
export function RejectGoodsSampleTrade(data) {
  return request({
    url: 'GoodsSampleNew/RejectGoodsSampleTrade',
    method: 'post',
    data: data
  })
}

// 批量取消
export function CancelGoodsSampleTrade(data) {
  return request({
    url: 'GoodsSampleNew/CancelGoodsSampleTrade',
    method: 'post',
    data: data
  })
}

// 支付宝回调 测试开发用
export function ManualAliOrderPayNotify(data) {
  return request({
    url: 'GoodsSampleNew/ManualAliOrderPayNotify',
    method: 'get',
    params: data
  })
}

// 样品下单订单列表导出
export function ExportGoodsSampleTradesList(data) {
  return request({
    url: 'GoodsSampleNew/ExportGoodsSampleTradesList',
    method: 'get',
    params: data
  })
}

// 查看寄样重复订单
export function GetRepeatTrade(data) {
  return request({
    url: 'GoodsSampleNew/GetRepeatTrade',
    method: 'post',
    data
  })
}

// 查看导出寄样重复订单
export function GetRepeatSampleOrderWithImp(data) {
  return request({
    url: 'GoodsSampleNew/GetRepeatSampleOrderWithImp',
    method: 'get',
    params: data
  })
}

export function GetNotForSaleInfo(data) {
  return request({
    url: 'GoodsSampleNew/GetNotForSaleInfo',
    method: 'post',
    data
  })
}

// 原料占用详情
export function GetMapleStockoutOrderNoCheckPageList(data) {
  return request({
    url: 'StockOutOrder/GetMapleStockoutOrderNoCheckPageList',
    method: 'get',
    params: data
  })
}


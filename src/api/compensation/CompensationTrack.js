import request from '@/utils/request'

export function GetCompensationManagementList(data) {
  return request({
    url: 'CompensationManagement/GetCompensationManagementList',
    method: 'get',
    params: data
  })
}

// 查询责任方
export function GetLogisticsList(data) {
  return request({
    url: 'CompensationManagement/GetLogisticsList',
    method: 'get',
    params: data
  })
}

// 关联仓库
export function GetWarehouseList(data) {
  return request({
    url: 'CompensationManagement/GetWarehouseList',
    method: 'get',
    params: data
  })
}

// 查询负责人
export function GetCreateUserList(data) {
  return request({
    url: 'CompensationManagement/GetCreateUserList',
    method: 'get',
    params: data
  })
}

// 查询店铺
export function GetShopList(data) {
  return request({
    url: 'CompensationManagement/GetShopList',
    method: 'get',
    params: data
  })
}

// 赔付追踪查询订单信息
export function GetCompensationTrackingTradesList(data) {
  return request({
    url: 'CompensationManagement/GetCompensationTrackingTradesList',
    method: 'get',
    params: data
  })
}

// 赔付追踪初始化商品信息
export function InitializeGoodsInfo(data) {
  return request({
    url: 'CompensationManagement/InitializeGoodsInfo',
    method: 'get',
    params: data
  })
}

// 赔付追踪保存客诉物流赔付

export function SaveGoods(data) {
  return request({
    url: 'CompensationManagement/SaveCompensationTracking',
    method: 'post',
    data: data
  })
}

// 赔付追踪详情列表
export function GetPromotionDetailPageTurning(data) {
  return request({
    url: 'CompensationManagement/GetPromotionDetailPageTurning',
    method: 'get',
    params: data
  })
}

// 赔付追踪取消赔付单
export function CancelCompensationTracking(data) {
  return request({
    url: 'CompensationManagement/CancelCompensationTracking',
    method: 'post',
    data: data
  })
}

// 赔付追踪重新提交赔付单
export function ResubmitCompensationTracking(data) {
  return request({
    url: 'CompensationManagement/ResubmitCompensationTracking',
    method: 'post',
    data: data
  })
}

// 获取赔付单的状态变更记录
export function GetCompensationTrackingStatusChangeList(data) {
  return request({
    url: 'CompensationManagement/GetCompensationTrackingStatusChangeList',
    method: 'get',
    params: data
  })
}

// 导出赔付追踪列表
export function ExportompensationTrackingList(data) {
  return request({
    url: 'CompensationManagement/ExportompensationTrackingList',
    method: 'get',
    params: data
  })
}

// 确认和批量确认
export function AffirmCompensationTracking(data) {
  return request({
    url: 'CompensationManagement/AffirmCompensationTracking',
    method: 'post',
    data: data
  })
}

// 批量建赔付单
export function ImportCompensationTracking(data) {
  return request({
    url: 'CompensationManagement/ImportCompensationTracking',
    method: 'post',
    data: data
  })
}


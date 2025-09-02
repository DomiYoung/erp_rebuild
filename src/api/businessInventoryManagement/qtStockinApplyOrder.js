// 业务库存管理
import request from '@/utils/request'

// 其他入库申请
// 获取wms仓库
export function GetZtVirtualWarehouses(data) {
  return request({
    url: '/erp/Common/GetZtVirtualWarehouses',
    method: 'get',
    params: data
  })
}

// 获取公司主体
export function GetOrganizations(data) {
  return request({
    url: '/erp/Common/GetOrganizations',
    method: 'get',
    params: data
  })
}
// 获取商品
export function GetProducts(data) {
  return request({
    url: '/erp/Common/GetProducts',
    method: 'get',
    params: data
  })
}
// 作废
export function InvalidQtStock(data) {
  return request({
    url: '/erp/QtStockinOrder/InvalidQtStock',
    method: 'post',
    data
  })
}
// 推送仓库
export function PushOrderQtStockIn(data) {
  return request({
    url: '/erp/QtStockinOrder/PushOrderQtStockIn',
    method: 'post',
    data
  })
}
// 回传旺店通
export function OmsOrderSyncQtStockIn(data) {
  return request({
    url: '/erp/QtStockinOrder/OmsOrderSyncQtStockIn',
    method: 'post',
    data
  })
}
// 撤回推送
export function RecallOrderQtStockIn(data) {
  return request({
    url: '/erp/QtStockinOrder/RecallOrderQtStockIn',
    method: 'post',
    data
  })
}
// 查询入库详情
export function GetStockInDetailListById(data) {
  return request({
    url: '/erp/QtStockinOrder/GetStockInDetailListById',
    method: 'get',
    params: data
  })
}
// 查询旺店通入库详情
export function GetWdtStockInDetailListById(data) {
  return request({
    url: '/erp/QtStockinOrder/GetWdtStockInDetailListById',
    method: 'get',
    params: data
  })
}

// 查询物流公司
export function GetLogisticsCompanies(data) {
  return request({
    url: '/erp/QtStockinOrder/GetLogisticsCompanies',
    method: 'get',
    params: data
  })
}

// 推送日志
export function GetPushLogInfo(data) {
  return request({
    url: '/erp/QtStockinOrder/GetPushLogInfo',
    method: 'get',
    params: data
  })
}

// 入库单推送日志
export function GetPushLogInfoByStock(data) {
  return request({
    url: '/erp/QtStockinOrder/GetPushLogInfoByStock',
    method: 'get',
    params: data
  })
}

// 获取旺店通源单数据
export function SyncWdtStockinInfo(data) {
  return request({
    url: '/erp/QtStockinOrder/SyncWdtStockinInfo',
    method: 'post',
    data
  })
}

// 其他出库申请

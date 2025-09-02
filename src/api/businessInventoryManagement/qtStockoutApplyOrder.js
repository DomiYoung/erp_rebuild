// 其他出库申请
import request from '@/utils/request'

// 作废
export function InvalidQtStock(data) {
  return request({
    url: '/erp/QtStockOutOrder/InvalidQtStock',
    method: 'post',
    data
  })
}
// 推送仓库
export function PushOrderQtStockOut(data) {
  return request({
    url: '/erp/QtStockOutOrder/PushOrderQtStockOut',
    method: 'post',
    data
  })
}
// 回传旺店通
export function OmsOrderSyncQtStockOut(data) {
  return request({
    url: '/erp/QtStockOutOrder/OmsOrderSyncQtStockOut',
    method: 'post',
    data
  })
}
// 撤回推送
export function RecallOrderQtStockOut(data) {
  return request({
    url: '/erp/QtStockOutOrder/RecallOrderQtStockOut',
    method: 'post',
    data
  })
}
// 查询出库详情
export function GetStockOutDetailListById(data) {
  return request({
    url: '/erp/QtStockOutOrder/GetStockOutDetailListById',
    method: 'get',
    params: data
  })
}
// 查询旺店通出库详情
export function GetWdtStockOutDetailListById(data) {
  return request({
    url: '/erp/QtStockOutOrder/GetWdtStockOutDetailListById',
    method: 'get',
    params: data
  })
}

// 根据仓库查询物流公司
export function GetLogisticsCompanies(data) {
  return request({
    url: '/erp/QtStockOutOrder/GetLogisticsCompanies',
    method: 'get',
    params: data
  })
}

// 推送日志
export function GetPushLogInfo(data) {
  return request({
    url: '/erp/QtStockOutOrder/GetPushLogInfo',
    method: 'get',
    params: data
  })
}

// 出库单推送日志
export function GetPushLogInfoByStock(data) {
  return request({
    url: '/erp/QtStockoutOrder/GetPushLogInfoByStock',
    method: 'get',
    params: data
  })
}
// 获取旺店通源单数据
export function SyncWdtStockOutInfo(data) {
  return request({
    url: '/erp/QtStockOutOrder/SyncWdtStockOutInfo',
    method: 'post',
    data
  })
}


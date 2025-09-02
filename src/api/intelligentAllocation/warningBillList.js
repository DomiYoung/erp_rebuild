// 预警单列表

import request from '@/utils/request'

// list
export function GetPreTransferWarningList(data) {
  return request({
    url: 'PretransferWarning/GetPreTransferWarningList',
    method: 'post',
    data: data
  })
}

// 导出
export function ExportPreTransferWarning(data) {
  return request({
    url: 'PretransferWarning/ExportPreTransferWarning',
    method: 'get',
    params: data
  })
}

// 调入/出仓库下拉
export function GetPreTransferWarningBigWarehouseList(data) {
  return request({
    url: 'PretransferWarning/GetPreTransferWarningBigWarehouseList',
    method: 'get',
    params: data
  })
}

// list修改调拨数
export function UpdateWarning(data) {
  return request({
    url: 'PretransferWarning/UpdateWarning',
    method: 'post',
    data
  })
}

// 查看调拨路由
export function GetPretransferRouteList(data) {
  return request({
    url: 'PretransferWarning/GetPretransferRouteList',
    method: 'get',
    params: data
  })
}

// 提交
export function UpdateCommittedStatus(data) {
  return request({
    url: 'PretransferWarning/UpdateCommittedStatus',
    method: 'post',
    data
  })
}

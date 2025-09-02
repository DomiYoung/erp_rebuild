// 预调拨审核

import request from '@/utils/request'

// 预调拨审核list
export function GetPreTransfer(data) {
  return request({
    url: 'PreTransfer/GetPreTransfer',
    method: 'get',
    params: data
  })
}

// 导出
export function ExportPreTransferDeatil(data) {
  return request({
    url: 'PreTransfer/ExportPreTransferDeatil',
    method: 'post',
    data
  })
}

// 导入
export function ImportPreTransferDeatil(data) {
  return request({
    url: 'PreTransfer/ImportPreTransferDeatil',
    method: 'post',
    data
  })
}

// 更改状态
export function UpdateStatus(data) {
  return request({
    url: 'PreTransfer/UpdateStatus',
    method: 'post',
    data
  })
}

// 详情-tab
export function QueryPreTransfer(data) {
  return request({
    url: 'PreTransfer/QueryPreTransfer',
    method: 'get',
    params: data
  })
}

// 编辑保存
export function SavePreTransfer(data) {
  return request({
    url: 'PreTransfer/SavePreTransfer',
    method: 'post',
    data
  })
}

// 拆单
export function SpiltPreTransfer(data) {
  return request({
    url: 'PreTransfer/SpiltPreTransfer',
    method: 'post',
    data
  })
}

// 合单
export function CombinePreTransfer(data) {
  return request({
    url: 'PreTransfer/CombinePreTransfer',
    method: 'post',
    data
  })
}

// 操作日志
export function GetDocumentHistory(data) {
  return request({
    url: 'Supplier/GetDocumentHistory',
    method: 'get',
    params: data
  })
}

// 添加货品
export function GetAdditionGoods(data) {
  return request({
    url: 'PreTransfer/GetAdditionGoods',
    method: 'post',
    data
  })
}
// 编辑
export function GetPreTransferDetail(data) {
  return request({
    url: 'PreTransfer/GetPreTransferDetail',
    method: 'post',
    data
  })
}
// 获取当前权限
export function GetUserRoleByUserId(data) {
  return request({
    url: 'PreTransfer/GetUserRoleByUserId',
    method: 'get',
    params: data
  })
}

// 获取预调拨明细品牌
export function GetDetailBrands(data) {
  return request({
    url: 'PreTransfer/GetDetailBrands',
    method: 'get',
    params: data
  })
}

// 预调拨明细审核
export function ApproveDetails(data) {
  return request({
    url: 'PreTransfer/ApproveDetails',
    method: 'post',
    data
  })
}

// 预调拨审核保存前审核校验
export function PreTransferApprovedCheck(data) {
  return request({
    url: 'PreTransfer/PreTransferApprovedCheck',
    method: 'get',
    params: data
  })
}


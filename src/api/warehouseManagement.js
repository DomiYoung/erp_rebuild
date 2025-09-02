// 仓库管理

import request from '@/utils/request'

// 查询保宏旺店通台账
export function GetBhWtdStockAccount(data) {
  return request({
      url: 'BHStock/GetBhWtdStockAccount',
      method: 'get',
      params: data
  })
}

// 查询旺店通未匹配记录
export function GetUnprocessedBhStockChangeHistory(data) {
  return request({
      url: 'BHStock/GetUnprocessedBhStockChangeHistory',
      method: 'get',
      params: data
  })
}

// 查询旺店通未匹配记录
export function GetUnprocessedWtdStockChangeHistory(data) {
  return request({
      url: 'BHStock/GetUnprocessedWtdStockChangeHistory',
      method: 'get',
      params: data
  })
}

//手动匹配
export function ManualStockmapping(data) {
  return request({
    url: 'BHStock/ManualStockmapping',
    method: 'post',
    data: data
  })
}

// 导出
export function ExportMappingDetail(data) {
  return request({
      url: 'BHStock/ExportMappingDetail',
      method: 'post',
      data: data
  })
}

// 已匹配记录
export function GetBhWtdStockMappedList(data) {
  return request({
      url: 'BHStock/GetBhWtdStockMappedList',
      method: 'get',
      params: data
  })
}

// 已匹配数据明细 保宏
export function GetBhStockMappedDetail(data) {
  return request({
      url: 'BHStock/GetBhStockMappedDetail',
      method: 'get',
      params: data
  })
}

// 已匹配数据明细 旺店通
export function GetWtdStockMappedDetail(data) {
  return request({
      url: 'BHStock/GetWtdStockMappedDetail',
      method: 'get',
      params: data
  })
}

//解绑
export function ManualStockUnbundling(data) {
  return request({
    url: 'BHStock/ManualStockUnbundling',
    method: 'post',
    data: data
  })
}

//库龄查询列表
export function GetBhStockAgeList(data) {
  return request({
      url: 'BHStock/GetBhStockAgeList',
      method: 'get',
      params: data
  })
}

//获取操作日志
export function GetBhWtdStockMappedHistory(data) {
  return request({
      url: 'BHStock/GetBhWtdStockMappedHistory',
      method: 'get',
      params: data
  })
}

//库存变动明细异常处理列表
export function GetBhWtdStockChangeDetail(data) {
  return request({
      url: 'BHStock/GetBhWtdStockChangeDetail',
      method: 'get',
      params: data
  })
}

//库存匹配列表 操作人下拉列表
export function GetMappingUsers(data) {
  return request({
      url: 'BHStock/GetMappingUsers',
      method: 'get',
      params: data
  })
}
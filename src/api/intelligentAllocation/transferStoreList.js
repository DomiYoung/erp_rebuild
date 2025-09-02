// 调拨仓库配置

import request from '@/utils/request';

// 获取调拨仓库配置
export function GetPreTransferWarehouseConfigList(data) {
  return request({
    url: 'PreTransferWarehouseConfig/GetPreTransferWarehouseConfigList',
    method: 'get',
    params: data
  })
}

// 新增调拨仓库配置
export function InsertPreTransferWarehouseConfig(data) {
  return request({
    url: 'PreTransferWarehouseConfig/InsertPreTransferWarehouseConfig',
    method: 'post',
    data: data
  })
}

// 编辑调拨仓库配置
export function UpdatePreTransferWarehouseConfig(data) {
  return request({
    url: 'PreTransferWarehouseConfig/UpdatePreTransferWarehouseConfig',
    method: 'post',
    data: data
  })
}

// 仓库下拉/穿梭框
export function GetWarehouseList(data) {
  return request({
    url: 'PreTransferWarehouseConfig/GetWarehouseList',
    method: 'get',
    params: data
  })
}

// 获取详情
export function GetPreTransferWarehouseConfigById(data) {
  return request({
    url: 'PreTransferWarehouseConfig/GetPreTransferWarehouseConfigById',
    method: 'get',
    params: data
  })
}

// 导入
export function ImportPreTransferWarehouseConfigDeatil(data) {
  return request({
    url: 'PreTransferWarehouseConfig/ImportPreTransferWarehouseConfigDeatil',
    method: 'post',
    data: data
  })
}

// 仓库基础配置

import request from '@/utils/request';

// list
export function GetPretransferBaseWarehouseConfigList(data) {
  return request({
    url: 'PretransferBaseWarehouseConfig/GetPretransferBaseWarehouseConfigList',
    method: 'get',
    params: data
  })
}

// 大仓列表
export function GetBigWarehouseConfigList(data) {
  return request({
    url: 'PretransferBaseWarehouseConfig/GetBigWarehouseConfigList',
    method: 'get',
    params: data
  })
}

// 新增操作仓库列表
export function GetWarehouseConfigList(data) {
  return request({
    url: 'PretransferBaseWarehouseConfig/GetWarehouseConfigList',
    method: 'get',
    params: data
  })
}

// 新增
export function SaveBaseWarehouseConfig(data) {
  return request({
    url: 'PretransferBaseWarehouseConfig/SaveBaseWarehouseConfig',
    method: 'post',
    data
  })
}

// 详情
export function GetPretransferBaseWarehouseConfigById(data) {
  return request({
    url: 'PretransferBaseWarehouseConfig/GetPretransferBaseWarehouseConfigById',
    method: 'get',
    params: data
  })
}
// 调拨预警配置

import request from '@/utils/request';

// 调拨预警配置list
export function GetTransaferGoodsConfigList(data) {
  return request({
    url: 'PreTransferGoodsConfig/GetTransaferGoodsConfigList',
    method: 'get',
    params: data
  })
}

// 分类列表
export function GetClassNameList(data) {
  return request({
    url: 'PreTransferGoodsConfig/GetClassNameList',
    method: 'get',
    params: data
  })
}

// 品牌列表
export function GetBrandList(data) {
  return request({
    url: 'PreTransferGoodsConfig/GetBrandList',
    method: 'get',
    params: data
  })
}

// 新增
export function InsertPreTransferGoodsConfig(data) {
  return request({
    url: 'PreTransferGoodsConfig/InsertPreTransferGoodsConfig',
    method: 'post',
    data: data
  })
}

// 查询已有配置商品
export function GetConfigedProductList(data) {
  return request({
    url: 'PreTransferGoodsConfig/GetConfigedProductList',
    method: 'get',
    params: data
  })
}

// 导入
export function ImportPreTransferGoodsConfigDeatil(data) {
  return request({
    url: 'PreTransferGoodsConfig/ImportPreTransferGoodsConfigDeatil',
    method: 'post',
    data: data
  })
}

// 根据编码获取货品
export function GetProductByGoodsNo(data) {
  return request({
    url: 'PreTransferGoodsConfig/GetProductByGoodsNo',
    method: 'get',
    params: data
  })
}

// 根据货品查询仓库
export function GetWarehouseByGoodsNo(data) {
  return request({
    url: 'PreTransferGoodsConfig/GetWarehouseByGoodsNo',
    method: 'get',
    params: data
  })
}

// 单品删除仓库
export function DeletePreTransferGoodsConfig(data) { 
  return request({
    url: 'PreTransferGoodsConfig/DeletePreTransferGoodsConfig',
    method: 'post',
    data: data
  })
}

// 编辑
export function UpdatePreTransferGoodsConfig(data) { 
  return request({
    url: 'PreTransferGoodsConfig/UpdatePreTransferGoodsConfig',
    method: 'post',
    data: data
  })
}
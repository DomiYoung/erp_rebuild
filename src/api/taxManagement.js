
// 价税管理
import request from '@/utils/request'

// 获取税率
export function GetProductPricePageList(data) {
  return request({
    url: 'ProductPrice/GetProductPricePageList',
    method: 'get',
    params: data
  })
}

// 获取价格list
export function GetPriceForAllLevel(data) {
  return request({
    url: 'ProductPrice/GetPriceForAllLevel',
    method: 'get',
    params: data
  })
}

// 获取表头及表头定义
export function GetProductPriceColumns(data) {
  return request({
    url: 'ProductPrice/GetProductPriceColumns',
    method: 'get',
    params: data
  })
}

// 总代、自有品牌价格一览
export function GetPLListByCondition(data) {
  return request({
    url: 'ProductPrice/GetPLListByCondition',
    method: 'get',
    params: data
  })
}

// 平台价格一览
export function GetSupplyPriceListByCondition(data) {
  return request({
    url: 'ProductPrice/GetSupplyPriceListByCondition',
    method: 'get',
    params: data
  })
}

// 内部商品价格修改
export function SaveProductPrice(data) {
  return request({
    url: 'ProductPrice/SaveProductPrice',
    method: 'post',
    data: data
  })
}

// 修改单个价格
export function ChangeFixPrice(data) {
  return request({
    url: 'ProductPrice/ChangeFixPrice',
    method: 'post',
    data: data
  })
}

// 外部商品价格一览导出
export function CommodityPriceOutExport(data) {
  return request({
    url: 'ProductPrice/CommodityPriceOutExport',
    method: 'get',
    params: data
  })
}

// 内部商品价格一览导出
export function CommodityPriceInsideExport(data) {
  return request({
    url: 'ProductPrice/CommodityPriceInsideExport',
    method: 'get',
    params: data
  })
}

// 导入价格一览
export function CommodityPriceInsideImport(data) {
  return request({
    url: 'ProductPrice/CommodityPriceInsideImport',
    method: 'post',
    data: data
  })
}

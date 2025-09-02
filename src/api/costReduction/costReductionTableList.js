import request from '@/utils/request'

// 商品列表
export function GetGoodsBasePriceList(data) {
  return request({
    url: 'erp/CostDown/GetGoodsBasePriceList',
    method: 'post',
    data: data
  })
}

// 商品类别下拉框
export function GetGoodsTypeList(data) {
  return request({
    url: 'erp/CostDown/GetGoodsTypeList',
    method: 'get',
    params: data
  })
}

// 代工费列表

export function GetGoodsProcessCostList(data) {
  return request({
    url: 'erp/CostDown/GetGoodsProcessCostList',
    method: 'post',
    data: data
  })
}

// 商品导入
export function ImportGoodsBasePriceList(data) {
  return request({
    url: 'erp/CostDown/ImportGoodsBasePriceList',
    method: 'post',
    data: data
  })
}

// 代工费导入
export function ImportProcessGoodsBasePriceList(data) {
  return request({
    url: 'erp/CostDown/ImportProcessGoodsBasePriceList',
    method: 'post',
    data: data
  })
}

// 委外供应商下拉
export function GetOutProvider(data) {
  return request({
    url: 'erp/EexcuteDataSource/GetOutProvider',
    method: 'get',
    params: data
  })
}

// 获取采购基准价详情
export function GetPurchaseBasePriceById(data) {
  return request({
    url: 'erp/CostDown/GetPurchaseBasePriceById',
    method: 'get',
    params: data
  })
}

// 复制时最新前基准价明细
export function GetBeforePurchaseBasePriceById(data) {
  return request({
    url: 'erp/CostDown/GetBeforePurchaseBasePriceById',
    method: 'get',
    params: data
  })
}


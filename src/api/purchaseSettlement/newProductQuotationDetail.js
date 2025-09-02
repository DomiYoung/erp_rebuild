/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-03-22 19:29:39
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-14 16:08:00
 */

import request from '@/utils/request'

// 根据bom/损耗率 查询物料明细
const GetCgNewProductQuotationGoods = function (data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/GetCgNewProductQuotationGoods',
    method: 'get',
    params: data
  })
}
// 查询报价成本数据
const GetCgNewProductQuotationPrice = function (data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/GetCgNewProductQuotationPrice',
    method: 'post',
    data: data
  })
}
// 获取商品报价成本详情
const GetCgNewProductQuotationPriceDetail = function (data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/GetCgNewProductQuotationPriceDetail',
    method: 'get',
    params: data
  })
}
// 获取货品是否是直采 
const GetProductPuchaseType = function (data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/GetProductPuchaseType',
    method: 'get',
    params: data
  })
}
// 获取货品下拉列表
const GetMaterialSkuDrop = function (data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/GetMaterialSkuDrop',
    method: 'post',
    data: data
  })
}
// 获取BOM下拉列表
const GetBom = function (data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/GetBom',
    method: 'get',
    params: data
  })
}

// 批量生成标准成本
const BatchCreateCgNewProductPrice = function (data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/BatchCreateCgNewProductPrice',
    method: 'post',
    data: data
  })
}

export default {
  GetCgNewProductQuotationGoods,
  GetCgNewProductQuotationPrice,
  GetCgNewProductQuotationPriceDetail,
  GetProductPuchaseType,
  GetMaterialSkuDrop,
  GetBom,
  BatchCreateCgNewProductPrice
}

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-24 11:45:35
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-08 15:35:59
 */
import request from '@/utils/request'

// 获取采购商品列表
const GetGoodsSupplyPriceList = function(data) {
  return request({
    url: '/erp/CgSupplyPriceApprove/GetGoodsSupplyPriceList',
    method: 'post',
    data: data
  })
}
// 供货价导入商品
const ImportGoodsSupplyPriceList = function(data) {
  return request({
    url: '/erp/CgSupplyPriceApprove/ImportGoodsSupplyPriceList',
    method: 'post',
    data: data
  })
}
// 采购单导入商品
const ImportGoodsSupplyPriceListForPurchase = function(data) {
  return request({
    url: '/erp/CgSupplyPriceApprove/ImportGoodsSupplyPriceListForPurchase',
    method: 'post',
    data: data
  })
}
// 获取当前商品实时供货价
const GetGoodsRealTimeSupplyPrice = function(data) {
  return request({
    url: '/erp/CgSupplyPriceApprove/GetGoodsRealTimeSupplyPrice',
    method: 'post',
    data: data
  })
}

// 商品阶梯配置模型阶梯数分阶查询
const GetErpTieredPricingTemplateUnitNum = function(data) {
  return request({
    url: '/erp/ErpTieredPricingTemplate/GetErpTieredPricingTemplateUnitNum',
    method: 'get',
    params: data
  })
}
// 采购供货价阶梯价明细查询 原供货价
const GetList = function(data) {
  return request({
    url: 'erp/Query/GetList',
    method: 'post',
    data: data
  })
}
export default {
  GetGoodsSupplyPriceList,
  ImportGoodsSupplyPriceList,
  ImportGoodsSupplyPriceListForPurchase,
  GetGoodsRealTimeSupplyPrice,
  GetErpTieredPricingTemplateUnitNum,
  GetList
}

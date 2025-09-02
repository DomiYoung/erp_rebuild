// 应收实收对账单

import request from '@/utils/request'
// 结算数据列表
export function GetSettlements(data) {
  return request({
    url: 'CShopAlipayMatch/GetSettlements',
    method: 'post',
    data
  })
}

// 结算数据列表 导出
export function ExportSettlements(data) {
  return request({
    url: 'CShopAlipayMatch/ExportSettlements',
    method: 'post',
    data
  })
}

// 账单数据列表
export function GetBills(data) {
  return request({
    url: 'CShopAlipayMatch/GetBills',
    method: 'post',
    data
  })
}

// 账单数据列表 导出
export function ExportBills(data) {
  return request({
    url: 'CShopAlipayMatch/ExportBills',
    method: 'post',
    data
  })
}

// 店铺下拉
export function GetCShopList(data) {
  return request({
    url: 'CShopAlipayMatch/GetCShopList',
    method: 'get',
    params: data
  })
}

// 渠道下拉
export function GetSalesChannelList(data) {
  return request({
    url: 'CShopAlipayMatch/GetSalesChannel',
    method: 'get',
    params: data
  })
}

// 公司下拉
export function GetCompanyList(data) {
  return request({
    url: 'CShopAlipayMatch/GetCompany',
    method: 'get',
    params: data
  })
}

// 详情
export function GetMatchDetails(data) {
  return request({
    url: 'CShopAlipayMatch/GetMatchDetails',
    method: 'post',
    data
  })
}

// 处理
export function Manualmapping(data) {
  return request({
    url: 'CShopAlipayMatch/Manualmapping',
    method: 'post',
    data
  })
}
// 解绑
export function Unbundling(data) {
  return request({
    url: 'CShopAlipayMatch/Unbundling',
    method: 'post',
    data
  })
}

// 解绑前判断是否加入结算
export function CheckSubOrderIsSettlement(data) {
  return request({
    url: 'CShopAlipayMatch/CheckSubOrderIsSettlement',
    method: 'get',
    params: data
  })
}

// 获取站内推广费用列表
export function GetProfitCenterSitePromotionList(data) {
  return request({
    url: 'ProfitCenter/GetProfitCenterSitePromotionList',
    method: 'get',
    params: data
  })
}
// 上传站内
export function ImportProfitCenterSite(data) {
  return request({
    url: 'ProfitCenter/ImportProfitCenterSite',
    method: 'post',
    data
  })
}
// 上传站外
export function ImportProfitCenterOutside(data) {
  return request({
    url: 'ProfitCenter/ImportProfitCenterOutside',
    method: 'post',
    data
  })
}

// 站外推广费导入list
export function GetProfitCenterOutsideList(data) {
  return request({
    url: 'ProfitCenter/GetProfitCenterOutsideList',
    method: 'get',
    params: data
  })
}

// 数据对比
export function CompareProfitCenterOutside(data) {
  return request({
    url: 'ProfitCenter/CompareProfitCenterOutside',
    method: 'post',
    data
  })
}

// 站内数据对比
export function CompareProfitCenterSitePromotion(data) {
  return request({
    url: 'ProfitCenter/CompareProfitCenterSitePromotion',
    method: 'post',
    data
  })
}

/**
 *  nc 对账明细
 *  2021/11/19
 */

// NC 数据查询
export function getNCdataList(data) {
  return request({
    url: 'ReconCiliation/DF_MappongAndFlat_Query',
    method: 'get',
    params: data
  })
}

export function GetCompany(data) {
  return request({
    url: 'CShopAlipayMatch/GetCompany',
    method: 'get',
    params: data
  })
}

// 查询账单数据
export function GetDetailsQuery(data) {
  return request({
    url: 'ReconCiliation/Doc_Recon_Applaction_DetailsQuery',
    method: 'get',
    params: data
  })
}


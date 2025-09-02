// 红人结算-账单配置

import request from '@/utils/request'

// 品牌配置list
export function GetBrandConfigList(data) {
  return request({
    url: 'KOLHandle/GetBrandConfigList',
    method: 'get',
    params: data
  })
}

// 品牌配置新增
export function AddBrandConfig(data) {
  return request({
    url: 'KOLHandle/AddBrandConfig',
    method: 'post',
    data
  })
}

// 品牌配置导出
export function DeriveBrandConfigList(data) {
  return request({
    url: 'KOLHandle/DeriveBrandConfigList',
    method: 'get',
    params: data
  })
}

// 品牌配置导入
export function ImportBrandConfig(data) {
  return request({
    url: 'KOLHandle/ImportBrandConfig',
    method: 'post',
    data
  })
}

// 品牌配置单条删除
export function DeleteBrandConfig(data) {
  return request({
    url: 'KOLHandle/DeleteBrandConfig',
    method: 'post',
    data
  })
}

// 品牌配置编辑保存
export function UpdateBrandConfig(data) {
  return request({
    url: 'KOLHandle/UpdateBrandConfig',
    method: 'post',
    data
  })
}

// 品牌配置批量删除
export function DeleteBrandConfigList(data) {
  return request({
    url: 'KOLHandle/DeleteBrandConfigList',
    method: 'post',
    data
  })
}

// 品牌配置批量延期
export function DelayBrandConfigList(data) {
  return request({
    url: 'KOLHandle/DelayBrandConfigList',
    method: 'post',
    data
  })
}

// 仓库下拉
export function GetWarehouseListIncludeAll(data) {
  return request({
    url: 'CostPriceRuleSetting/GetWarehouseListIncludeAll',
    method: 'get',
    params: data
  })
}

// 承运商下拉
export function GetKDLogisticsInfo(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetKDLogisticsInfo',
    method: 'get',
    params: data
  })
}

// 规则名称下拉菜单
export function GetLogisticsRuleInfo(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetLogisticsRuleInfo',
    method: 'get',
    params: data
  })
}

// 账单配置
// 账单配置list
export function GetKolShopBillList(data) {
  return request({
    url: 'CshopClearingConfig/GetKolShopBillList',
    method: 'get',
    params: data
  })
}

// 新增/编辑
export function UpdateKolShopSettlementConfig(data) {
  return request({
    url: 'CshopClearingConfig/UpdateKolShopSettlementConfig',
    method: 'post',
    data
  })
}

// 详情
export function GetKolShopBillByNo(data) {
  return request({
    url: 'CshopClearingConfig/GetKolShopBillByNo',
    method: 'get',
    params: data
  })
}

// 历史版本
export function GetHistoryByShopNo(data) {
  return request({
    url: 'CshopClearingConfig/GetHistoryByShopNo',
    method: 'get',
    params: data
  })
}

// 历史版本2
export function GetVersionHistory(data) {
  return request({
    url: 'CshopClearingConfig/GetVersionHistory',
    method: 'get',
    params: data
  })
}

// 阶梯tree查询
export function GetBillConfigTree(data) {
  return request({
    url: 'CshopClearingConfig/GetBillConfigTree',
    method: 'get',
    params: data
  })
}

// 查询分润信息
export function GetKolShopSettlementConfigByShopNo(data) {
  return request({
    url: 'KOLHandle/GetKolShopSettlementConfigByShopNo',
    method: 'get',
    params: data
  })
}

// 查询运费规则列表下拉
export function GetPostFeeRule(data) {
  return request({
    url: 'CshopClearingConfig/GetPostFeeRule',
    method: 'get',
    params: data
  })
}

// 查询人工费用下拉数据
export function GetLaborCostPersent(data) {
  return request({
    url: 'CshopClearingConfig/GetLaborCostPersent',
    method: 'get',
    params: data
  })
}

// 新增人工费用下拉数据
export function InsertLaborCostPersent(data) {
  return request({
    url: 'CshopClearingConfig/InsertLaborCostPersent',
    method: 'post',
    data
  })
}

// 新增运费规则下拉数据
export function InsertPostFeeRule(data) {
  return request({
    url: 'CshopClearingConfig/InsertPostFeeRule',
    method: 'post',
    data
  })
}

// 根据code查品牌名
export function GetBrandById(data) {
  return request({
    url: 'CshopClearingConfig/GetBrandById',
    method: 'get',
    params: data
  })
}

// 特殊规则list
export function GetSettlementSpecialConfig(data) {
  return request({
    url: 'CshopClearingConfig/GetSettlementSpecialConfig',
    method: 'get',
    params: data
  })
}

// 商品配置
// 商品配置list
export function GetCostPriceRuleSettingPageList(data) {
  return request({
    url: 'CostPriceRuleSetting/GetCostPriceRuleSettingPageList',
    method: 'get',
    params: data
  })
}

// 商品配置导出
export function ExportGetCostPriceRuleSetting(data) {
  return request({
    url: 'CostPriceRuleSetting/ExportGetCostPriceRuleSetting',
    method: 'get',
    params: data
  })
}

// 商品配置批量删除
export function DeleteCostPriceRuleSettingPageList(data) {
  return request({
    url: 'CostPriceRuleSetting/DeleteCostPriceRuleSettingPageList',
    method: 'post',
    data
  })
}

// 单条删除
export function DeleteCostPriceRuleSettingById(data) {
  return request({
    url: 'CostPriceRuleSetting/DeleteCostPriceRuleSettingById',
    method: 'post',
    data
  })
}

// 商品配置批量延期
export function DelayCostPriceRuleSettingPageList(data) {
  return request({
    url: 'CostPriceRuleSetting/DelayCostPriceRuleSettingPageList ',
    method: 'post',
    data
  })
}

// 新增
export function EditCostPriceRuleSetting(data) {
  return request({
    url: 'CostPriceRuleSetting/EditCostPriceRuleSetting',
    method: 'post',
    data
  })
}

// 商品配置 导入
export function ImportCostPriceRuleSetting(data) {
  return request({
    url: 'CostPriceRuleSetting/ImportCostPriceRuleSetting',
    method: 'post',
    data
  })
}

/* 直播配置 */
// 直播配置列表
export function GetLiveSettlementList(data) {
  return request({
    url: 'ShopSettlement/GetLiveSettlementList',
    method: 'get',
    params: data
  })
}

// 导入
export function ImportLiveSettlement(data) {
  return request({
    url: 'ShopSettlement/ImportLiveSettlement',
    method: 'post',
    data
  })
}
// 直播配置导入
export function ImportLiveSettlementSimple(data) {
  return request({
    url: 'ShopSettlement/ImportLiveSettlementSimple',
    method: 'post',
    data
  })
}
// 导出
export function ExportLiveSettlement(data) {
  return request({
    url: 'ShopSettlement/ExportLiveSettlement',
    method: 'get',
    params: data
  })
}

// 运费规则
// 运费规则列表
export function GetPostFeeRuleList(data) {
  return request({
    url: 'CshopClearingConfig/GetPostFeeRuleList',
    method: 'get',
    params: data
  })
}

// 根据id获取运费规则详情
export function GetPostFeeRuleById(data) {
  return request({
    url: 'CshopClearingConfig/GetPostFeeRuleById',
    method: 'get',
    params: data
  })
}

// 编辑运费规则
export function UpdatePostFeeRule(data) {
  return request({
    url: 'CshopClearingConfig/UpdatePostFeeRule',
    method: 'post',
    data
  })
}

// 生成结算单
export function CreateLiveSettle(data) {
  return request({
    url: 'ShopSettlement/CreateLiveSettle',
    method: 'get',
    params: data
  })
}

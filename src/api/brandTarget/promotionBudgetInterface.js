// 品牌推广预算
import request from '@/utils/request'
// 导入品牌预算
export function QueryeImportBrandbudgetData(data) {
  return request({
    url: 'CelebBrandBudget/ImportBrandbudgetData',
    method: 'post',
    data: data
  })
}
// 导出品牌预算
export function QueryeExportBrandbudgetData(data) {
  return request({
    url: 'CelebBrandBudget/ExportBrandbudgetData',
    method: 'get',
    params: data
  })
}
// 获取品牌站外预算与花费 主页面接口
export function QueryeGetBrandOutsideBudgetCosts(data) {
  return request({
    url: 'CelebBrandBudget/GetBrandOutsideBudgetCosts',
    method: 'get',
    params: data
  })
}
// 获取品牌调整数据  弹出框 /api/CelebBrandBudget/SubmitAdjustInfo
export function QueryeGetBrandBudgetAdjustInfo(data) {
  return request({
    url: 'CelebBrandBudget/GetBrandBudgetAdjustInfo',
    method: 'get',
    params: data
  })
}
// 获取品牌历年销售与预算  抽屉
export function QueryeGetBrandAllChannelBudgetCosts(data) {
  return request({
    url: 'CelebBrandBudget/GetBrandAllChannelBudgetCosts',
    method: 'get',
    params: data
  })
}
export function QueryeSubmitAdjustInfo(data) {
  return request({
    url: 'CelebBrandBudget/SubmitAdjustInfo',
    method: 'post',
    data: data
  })
}
export function GetBrandBudgetAdjustInfoTemp(data) {
  return request({
    url: 'CelebBrandBudget/GetBrandBudgetAdjustInfoTemp',
    method: 'get',
    params: data
  })
}
export function ImportInBrandbudgetData(data) {
  return request({
    url: 'CelebBrandBudget/ImportInBrandbudgetData',
    method: 'post',
    data: data
  })
}

/**
 *  2021/11/5
 *  品牌推广增加站内详情需求
 *  liujiang
 */

// 站内预算详情
export function GetBrandAllInChannelBudgetCosts(data) {
  return request({
    url: 'CelebBrandBudget/GetBrandAllInChannelBudgetCosts',
    method: 'get',
    params: data
  })
}

// 站外详情导出
export function ExportBrandbudgetData(data) {
  return request({
    url: 'CelebBrandBudget/ExportBrandbudgetData',
    method: 'get',
    params: data
  })
}

// 站内详情导出
export function ExportBrandbudgetInData(data) {
  return request({
    url: 'CelebBrandBudget/ExportBrandbudgetInData',
    method: 'get',
    params: data
  })
}


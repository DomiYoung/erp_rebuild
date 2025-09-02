import request from '@/utils/request'
// 推广预算审批

// 数据统计列表
export function GetApprovalInfo(data) {
  return request({
    url: 'CelebBrandBudget/GetApprovalInfo',
    method: 'get',
    params: data
  })
}

// 详情 调整前预算 本次预算
export function GetBrandAdjustApprovalData(data) {
  return request({
    url: 'CelebBrandBudget/GetBrandAdjustApprovalData',
    method: 'get',
    params: data
  })
}

// 详情 历史销售额
export function GetBrandHistoryBudgetSales(data) {
  return request({
    url: 'CelebBrandBudget/GetBrandHistoryBudgetSales',
    method: 'get',
    params: data
  })
}

// 历史销售额 年下拉
export function GetYearList(data) { 
  return request({
    url: 'CelebBrandBudget/GetYearList',
    method: 'get',
    params: data
  })
}

// 详情 累计预算
export function GetAddBudgetAdjustApprovalData(data) { 
  return request({
    url: 'CelebBrandBudget/GetAddBudgetAdjustApprovalData',
    method: 'get',
    params: data
  })
}

// 审核
export function ApproveOperation(data) {
  return request({
    url: 'CelebBrandBudget/ApproveOperation',
    method: 'post',
    data
  })
}
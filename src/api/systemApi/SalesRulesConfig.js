import request from '@/utils/request'

// 新增销售策略规则
export function InsertSaleRuleList(data) {
  return request({
    url: 'SalesRules/InsertSaleRuleList',
    method: 'post',
    data
  })
}
// 编辑销售策略规则
export function UpdateSaleRuleByRuleNo(data) {
  return request({
    url: 'SalesRules/UpdateSaleRuleByRuleNo',
    method: 'post',
    data
  })
}
// 开启销售策略规则
export function StartSaleRuleByRuleNo(data) {
  return request({
    url: 'SalesRules/StartSaleRuleByRuleNo',
    method: 'post',
    data
  })
}
// 关闭销售策略规则
export function StopSaleRuleByRuleNo(data) {
  return request({
    url: 'SalesRules/StopSaleRuleByRuleNo',
    method: 'post',
    data
  })
}
// 详情销售策略规则
export function GetSaleRuleInfoByRuleNo(data) {
  return request({
    url: 'SalesRules/GetSaleRuleInfoByRuleNo',
    method: 'get',
    params: data
  })
}

// 校验
export function CheckSaleRuleInfoByList(data) {
  return request({
    url: 'SalesRules/CheckSaleRuleInfoByList',
    method: 'post',
    data
  })
}
// 商品下拉 (编码 +名称搜索)
export function GetAllSpecs(data) {
  return request({
    url: 'ApiCommon/GetAllSpecs',
    method: 'get',
    params: data
  })
}

// 列表校验
export function CheckSaleRuleInfoByRulesNo(data) {
  return request({
    url: 'SalesRules/CheckSaleRuleInfoByRulesNo',
    method: 'post',
    data
  })
}

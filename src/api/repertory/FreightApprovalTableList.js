import request from '@/utils/request'

export function GetAllLogisticsCarrierInfo(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetAllLogisticsCarrierInfo',
    method: 'get',
    params: data
  })
}

// 查询列表
export function GetOakConfigList(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetDraftOakLogisticsPriceConfigList',
    method: 'get',
    params: data
  })
}

// 保存-草稿
export function SaveDraftOakLogistics(data) {
  return request({
    url: 'OakLogisticsPriceConfig/SaveDraftOakLogisticsPriceConfig',
    method: 'post',
    data: data
  })
}

// 查询基础费率详情
export function GetDraftOakDetailList(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetDraftOakLogisticsPriceConfigDetailList',
    method: 'get',
    params: data
  })
}

// 提交审批
export function SubmitForApproval(data) {
  return request({
    url: 'OakLogisticsPriceConfig/SubmitDraftOakLogisticsPriceConfig',
    method: 'post',
    data: data
  })
}

// 撤回审批
export function RevokeForApproval(data) {
  return request({
    url: 'OakLogisticsPriceConfig/RecallDraftOakLogisticsPriceConfig',
    method: 'post',
    data: data
  })
}

// 通过审批
export function SubmitApprove(data) {
  return request({
    url: 'OakLogisticsPriceConfig/ApprovalDraftOakLogisticsPriceConfig',
    method: 'post',
    data: data
  })
}

// 驳回审批
export function SubmitReject(data) {
  return request({
    url: 'OakLogisticsPriceConfig/RejectDraftOakLogisticsPriceConfig',
    method: 'post',
    data: data
  })
}

// 删除
export function DeleteDraftOakLogistics(data) {
  return request({
    url: 'OakLogisticsPriceConfig/DeleteDraftOakLogisticsPriceConfig',
    method: 'post',
    data: data
  })
}

// 物流配置仓库的下拉
export function GetWareHouseInfo(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetWareHouseInfo',
    method: 'get',
    params: data
  })
}
// 物流配置仓库的下拉数据源
export function GetWarehouseList(data) {
  return request({
    url: 'ApiCommon/GetWarehouseList',
    method: 'get',
    params: data
  })
}

// 批量启用/禁用
export function BatchEnableDisable(data) {
  return request({
    url: 'recon/LogisticsInfoConfig/BatchEnableDisable',
    method: 'post',
    data: data
  })
}


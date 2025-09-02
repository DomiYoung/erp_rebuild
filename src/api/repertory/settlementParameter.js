import request from '@/utils/request'
// 查询基础费率列表页
const GetOakLogisticsPriceConfigList = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetOakLogisticsPriceConfigList',
    method: 'get',
    params: data
  })
}
// 详情编辑
const GetOakLogisticsPriceConfigDetailList = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetOakLogisticsPriceConfigDetailList',
    method: 'get',
    params: data
  })
}
// 复制=编辑目的地
const GetOakLogisticsPriceConfigCopyList = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetOakLogisticsPriceConfigCopyList',
    method: 'get',
    params: data
  })
}
// 保存、删除费率
const SaveOakLogisticsPriceConfig = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/SaveOakLogisticsPriceConfig',
    method: 'post',
    data: data
  })
}
// 首续重详情
const GetConfigWeightDetailList = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetConfigWeightDetailList',
    method: 'get',
    params: data
  })
}
// 基础费率 操作日志
const GetChildrenHistory = function(data) {
  return request({
    url: 'Supplier/GetChildrenHistory',
    method: 'get',
    params: data
  })
}
// 查询折扣费率列表
const GetLogisticsDiscountRateList = function(data) {
  return request({
    url: 'LogisticsDiscountRate/GetLogisticsDiscountRateList',
    method: 'get',
    params: data
  })
}
// 保存折扣费率
const SaveLogisticsDiscountRate = function(data) {
  return request({
    url: 'LogisticsDiscountRate/SaveLogisticsDiscountRate',
    method: 'post',
    data: data
  })
}
// 编辑折扣费率
const GetLogisticsDiscountRateDetailList = function(data) {
  return request({
    url: 'LogisticsDiscountRate/GetLogisticsDiscountRateDetailList',
    method: 'get',
    params: data
  })
}

// 查询差异系数列表
const GetWarehouseVarianceConfigList = function(data) {
  return request({
    url: 'WarehouseVarianceConfig/GetWarehouseVarianceConfigList',
    method: 'get',
    params: data
  })
}
// 保存差异系数
const SaveWarehouseVarianceConfig = function(data) {
  return request({
    url: 'WarehouseVarianceConfig/SaveWarehouseVarianceConfig',
    method: 'post',
    data: data
  })
}
// 删除差异系数
const DeleteWarehouseVarianceConfig = function(data) {
  return request({
    url: 'WarehouseVarianceConfig/DeleteWarehouseVarianceConfig',
    method: 'post',
    data: data
  })
}
// 收款方绑定列表
const GetLogisticsPayeeConfigList = function(data) {
  return request({
    url: 'LogisticsPayeeConfig/GetLogisticsPayeeConfigList',
    method: 'get',
    params: data
  })
}
// 保存收款方
const SaveLogisticsPayeeConfig = function(data) {
  return request({
    url: 'LogisticsPayeeConfig/SaveLogisticsPayeeConfig',
    method: 'post',
    data: data
  })
}
// 列表页：
// 获取所有物流
const GetAllLogisticsInfo = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetAllLogisticsInfo',
    method: 'get',
    params: data
  })
}

// 获取所有仓库
const GetWareHouseInfo = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetWareHouseInfo',
    method: 'get',
    params: data
  })
}
// 弹窗页
// 获取物流
const GetWLLogisticsInfo = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetWLLogisticsInfo',
    method: 'get',
    params: data
  })
}
// 获取快递
const GetKDLogisticsInfo = function(data) {
  return request({
    url: 'OakLogisticsPriceConfig/GetKDLogisticsInfo',
    method: 'get',
    params: data
  })
}

export default{
  GetAllLogisticsInfo,
  GetWareHouseInfo,
  GetWLLogisticsInfo,
  GetKDLogisticsInfo,
  GetOakLogisticsPriceConfigList,
  GetOakLogisticsPriceConfigDetailList,
  SaveOakLogisticsPriceConfig,
  GetConfigWeightDetailList,
  GetLogisticsDiscountRateList,
  SaveLogisticsDiscountRate,
  GetLogisticsDiscountRateDetailList,
  GetWarehouseVarianceConfigList,
  SaveWarehouseVarianceConfig,
  DeleteWarehouseVarianceConfig,
  GetChildrenHistory,
  GetLogisticsPayeeConfigList,
  SaveLogisticsPayeeConfig,
  GetOakLogisticsPriceConfigCopyList
}

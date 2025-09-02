import request from '@/utils/request'

// 查询重量异常列表
const GetOrderFreightWeightAbnormalList = function(data) {
  return request({
    url: 'OrderFreightAbnormal/GetOrderFreightWeightAbnormalList',
    method: 'get',
    params: data
  })
}
// 查询费率异常列表
const GetOrderFreightRateAbnormalList = function(data) {
  return request({
    url: 'OrderFreightAbnormal/GetOrderFreightRateAbnormalList',
    method: 'get',
    params: data
  })
}
// 导出重量异常数据
const ExportOrderFreightWeightAbnormal = function(data) {
  return request({
    url: 'OrderFreightAbnormal/ExportOrderFreightWeightAbnormal',
    method: 'get',
    params: data
  })
}
// 导出费率异常数据
const ExportOrderFreightRateAbnormal = function(data) {
  return request({
    url: 'OrderFreightAbnormal/ExportOrderFreightRateAbnormal',
    method: 'get',
    params: data
  })
}
// 更新人下拉列表
const GetFreightStatementUpdateList = function(data) {
  return request({
    url: 'OrderFreightAbnormal/GetFreightStatementUpdateList',
    method: 'get',
    params: data
  })
}
// 重跑
const AnewAbnormalData = function(data) {
  return request({
    url: 'OrderFreightAbnormal/AnewAbnormalData',
    method: 'post',
    data: data
  })
}

export default{
  GetFreightStatementUpdateList,
  GetOrderFreightWeightAbnormalList,
  GetOrderFreightRateAbnormalList,
  ExportOrderFreightWeightAbnormal,
  ExportOrderFreightRateAbnormal,
  AnewAbnormalData
}
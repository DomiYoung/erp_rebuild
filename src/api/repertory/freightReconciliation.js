import request from '@/utils/request'

//运费对账单列表
const GetFreightStatementList = function(data) {
  return request({
    url: 'FreightStatement/GetFreightStatementList',
    method: 'get',
    params: data
  })
}
//更新人下拉列表
const GetFreightStatementCreateList = function(data) {
  return request({
    url: 'FreightStatement/GetFreightStatementCreateList',
    method: 'get',
    params: data
  })
}
//导入手工帐
const ImportFreightStatement = function(data) {
  return request({
    url: 'FreightStatement/ImportFreightStatement',
    method: 'post',
    data: data
  })
}
//生成结算账单
const InsertSettlementBill = function(data) {
  return request({
    url: 'FreightStatement/InsertSettlementBill',
    method: 'post',
    data: data
  })
}
//查看详情明细
const GetFreightStatementDetailList = function(data) {
  return request({
    url: 'FreightStatement/GetFreightStatementDetailList',
    method: 'post',
    data: data
  })
}
//更新
const UpdateFreightBySystemAbnormal = function(data) {
  return request({
    url: 'FreightStatement/UpdateFreightBySystemAbnormal',
    method: 'post',
    data: data
  })
}
//查看更新详情
const GetUpdatingTaskList = function(data) {
  return request({
    url: 'FreightStatement/GetUpdatingTaskList',
    method: 'get',
    params: data
  })
}
//删除
const DeleteManualBill = function(data) {
  return request({
    url: 'FreightStatement/DeleteManualBill',
    method: 'post',
    data: data
  })
}
//导出
const ExportFreightStatementList = function(data) {
  return request({
    url: 'FreightStatement/ExportFreightStatementList',
    method: 'post',
    data: data
  })
}
// 更新商品重量
const UpdateFreightByChangedProduct = function(data) {
  return request({
    url: 'FreightStatement/UpdateFreightByChangedProduct',
    method: 'post',
    data: data
  })
}

export default{
  GetFreightStatementCreateList,
  GetFreightStatementList,
  ImportFreightStatement,
  InsertSettlementBill,
  GetFreightStatementDetailList,
  UpdateFreightBySystemAbnormal,
  DeleteManualBill,
  ExportFreightStatementList,
  GetUpdatingTaskList,
  UpdateFreightByChangedProduct
}
import request from '@/utils/request'

//结算账单列表
const GetFreightSettlementBillList = function(data) {
  return request({
    url: 'FreightSettlementBill/GetFreightSettlementBillList',
    method: 'get',
    params: data
  })
}

//账单名称下拉列表
const GetFreightSettlementBillNameList = function(data) {
  return request({
    url: 'FreightSettlementBill/GetFreightSettlementBillList',
    method: 'get',
    params: data
  })
}
//核账
const SaveFreightSettlementBill = function(data) {
  return request({
    url: 'FreightSettlementBill/SaveFreightSettlementBill',
    method: 'post',
    data: data
  })
}
//导出
const ExportFreightSettlementBill = function(data) {
  return request({
    url: 'FreightSettlementBill/ExportFreightSettlementBill',
    method: 'get',
    params: data
  })
}
//删除
const DeleteFreightSettlementBill = function(data) {
  return request({
    url: 'FreightSettlementBill/DeleteFreightSettlementBill',
    method: 'post',
    data: data
  })
}
//详情列表
const GetFreightSettlementBillDetailList = function(data) {
  return request({
    url: 'FreightSettlementBill/GetFreightSettlementBillDetailList',
    method: 'get',
    params: data
  })
}
//保存付款申请单
const SubmitFreightSettlementBillInfo = function(data) {
  return request({
    url: 'FreightSettlementBill/SubmitFreightSettlementBillInfo',
    method: 'post',
    data: data
  })
}
export default{
  GetFreightSettlementBillNameList,
  GetFreightSettlementBillList,
  SaveFreightSettlementBill,
  ExportFreightSettlementBill,
  DeleteFreightSettlementBill,
  GetFreightSettlementBillDetailList,
  SubmitFreightSettlementBillInfo
}
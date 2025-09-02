import request from '@/utils/request'

//查询列表
const GetJingDongDailyBillList = function (data) {
  return request({
    url: 'BcstJingDongDailyBill/GetJingDongDailyBillList',
    method: 'get',
    params: data
  })
}
//导入账单
const ImportJingDongDailyBill = function (data) {
  return request({
      url: 'BcstJingDongDailyBill/ImportJingDongDailyBill',
      method: 'post',
      data: data
  })
}
//删除
const DeleteJingDongDailyBill = function (data) {
  return request({
      url: 'BcstJingDongDailyBill/DeleteJingDongDailyBill',
      method: 'post',
      data: data
  })
}
//生成数据报表
const GenerateJingDongDailyBill = function (data) {
  return request({
      url: 'BcstJingDongDailyBill/GenerateJingDongDailyBill',
      method: 'post',
      data: data
  })
}
//校验重复数据
const VerifyImportJingDongDailyBill = function (data) {
  return request({
    url: 'BcstJingDongDailyBill/VerifyImportJingDongDailyBill',
    method: 'get',
    params: data
  })
}
//详情
const GetJingDongDailyBillDetailList = function (data) {
  return request({
    url: 'BcstJingDongDailyBill/GetJingDongDailyBillDetailList',
    method: 'get',
    params: data
  })
}  
//导出
const ExportJingDongDailyBillDetail = function (data) {
  return request({
    url: 'BcstJingDongDailyBill/ExportJingDongDailyBillDetail',
    method: 'get',
    params: data
  })
}
export default {
  ImportJingDongDailyBill,
  GetJingDongDailyBillList,
  DeleteJingDongDailyBill,
  GenerateJingDongDailyBill,
  GetJingDongDailyBillDetailList,
  VerifyImportJingDongDailyBill,
  ExportJingDongDailyBillDetail
}
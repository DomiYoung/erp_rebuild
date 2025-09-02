import request from '@/utils/request'

// 查询列表页
const GetLogisticsVerifyList = function(data) {
  return request({
    url: 'LogisticsBillWeightVerify/GetLogisticsVerifyList',
    method: 'get',
    params: data
  })
}
// 创建人下拉列表
const GetLogisticsVerifyCreatorList = function(data) {
  return request({
    url: 'LogisticsBillWeightVerify/GetLogisticsVerifyCreatorList',
    method: 'get',
    params: data
  })
}
// 导入核验账单数据
const VerifyImportLogisticsFreightBill = function(data) {
  return request({
    url: 'LogisticsBillWeightVerify/VerifyImportLogisticsFreightBill',
    method: 'post',
    data: data
  })
}
// 导出核验账单数据
const ExportLogisticsVerifyList = function(data) {
  return request({
    url: 'LogisticsBillWeightVerify/ExportLogisticsVerifyList',
    method: 'post',
    data: data
  })
}
export default{
  GetLogisticsVerifyList,
  VerifyImportLogisticsFreightBill,
  ExportLogisticsVerifyList,
  GetLogisticsVerifyCreatorList,
}
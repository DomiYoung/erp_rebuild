import request from '@/utils/request'

// 查询运费账单列表数据
const GetLogisticsFreightBillList = function(data) {
  return request({
    url: 'LogisticsFreightBill/GetLogisticsFreightBillList',
    method: 'get',
    params: data
  })
}
// 导入
const ImportLogisticsFreightBill = function(data) {
  return request({
    url: 'LogisticsFreightBill/ImportLogisticsFreightBill',
    method: 'post',
    data: data
  })
}
// 批量提交
const UpdateLogisticsFreightBillCommitStatus = function(data) {
  return request({
    url: 'LogisticsFreightBill/UpdateLogisticsFreightBillCommitStatus',
    method: 'post',
    data: data
  })
}
//创建人下拉列表
const GetLogisticsFreightBillCreateList = function(data) {
  return request({
    url: 'LogisticsFreightBill/GetLogisticsFreightBillCreateList',
    method: 'get',
    params: data
  })
}
//删除
const DeleteLogisticsFreightBill = function(data) {
  return request({
    url: 'LogisticsFreightBill/DeleteLogisticsFreightBill',
    method: 'post',
    data: data
  })
}
// 单条导出
function ExportLogisticsOrderAreaBill (data) {
  return request({
    url: 'LogisticsFreightBill/ExportLogisticsOrderAreaBill',
    method: 'post',
    data: data
  })
}
export default{
  GetLogisticsFreightBillList,
  ImportLogisticsFreightBill,
  UpdateLogisticsFreightBillCommitStatus,
  GetLogisticsFreightBillCreateList,
  DeleteLogisticsFreightBill,
  ExportLogisticsOrderAreaBill
}
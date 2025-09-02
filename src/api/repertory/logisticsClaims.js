import request from '@/utils/request'

// 查询物流赔付列表数据
const GetLogisticsCompensationList = function(data) {
  return request({
    url: 'LogisticsCompensation/GetLogisticsCompensationList',
    method: 'get',
    params: data
  })
}

//创建人下拉列表
const GetBillCreateUserList = function(data) {
  return request({
    url: 'CompensationManagement/GetBillCreateUserList',
    method: 'get',
    params: data
  })
}
// 导入
const ImportLogisticsCompensation = function(data) {
  return request({
    url: 'LogisticsCompensation/ImportLogisticsCompensation',
    method: 'post',
    data: data
  })
}
// 批量提交
const UpdateLogisticsCompensationCommitStatus = function(data) {
  return request({
    url: 'LogisticsCompensation/UpdateLogisticsCompensationCommitStatus',
    method: 'post',
    data: data
  })
}
// 删除
const DeleteLogisticsCompensation = function(data) {
  return request({
    url: 'LogisticsCompensation/DeleteLogisticsCompensation',
    method: 'post',
    data: data
  })
}
// 赔付明细查询列表
const GetLogisticsCompensationDetailList  = function(data) {
  return request({
    url: 'LogisticsCompensation/GetLogisticsCompensationDetailList',
    method: 'get',
    params: data
  })
}
// 导出
const ExportLogisticsBillDetai  = function(data) {
  return request({
    url: 'LogisticsCompensation/ExportLogisticsBillDetai',
    method: 'get',
    params: data
  })
}

// 承运商下拉
const GetSettlementCarrierList  = function(data) {
  return request({
    url: 'CompensationManagement/GetSettlementCarrierList',
    method: 'get',
    params: data
  })
}

export default{
  GetLogisticsCompensationList,
  GetBillCreateUserList,
  ImportLogisticsCompensation,
  UpdateLogisticsCompensationCommitStatus,
  DeleteLogisticsCompensation,
  GetLogisticsCompensationDetailList,
  ExportLogisticsBillDetai,
  GetSettlementCarrierList
}
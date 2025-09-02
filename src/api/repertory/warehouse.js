import request from '@/utils/request'

// 运费账单导入
const ImportLogisticsBill = function(data) {
  return request({
    url: 'nc/LogisticsFreightBill/ImportLogisticsBill',
    method: 'post',
    data: data
  })
}
// 发起对账
const AddFreightEstimate = function(data) {
  return request({
    url: 'nc/LogisticsFreightBill/AddFreightEstimate',
    method: 'post',
    data: data
  })
}
// 生成汇总
const SummaryReportFreightEstimate = function(data) {
  return request({
    url: 'nc/LogisticsFreightBill/SummaryReportFreightEstimate',
    method: 'post',
    data: data
  })
}
// 删除
const DeleteFreightEstimate = function(data) {
  return request({
    url: 'nc/LogisticsFreightBill/DeleteFreightEstimate',
    method: 'post',
    data: data
  })
}
// NC
const SubmitTONC = function(data) {
  return request({
    url: 'nc/LogisticsFreightBill/SubmitTONC',
    method: 'post',
    data: data
  })
}
// srm
const SubmitTOSRM = function(data) {
  return request({
    url: 'erp/LogisticsFreightBill/SubmitTOSRM',
    method: 'post',
    data: data
  })
}
// ---------------------- 仓储物流---运费预估单
// 生成汇总
const GenerateEstimateSummary = function(data) {
  return request({
    url: 'nc/ExpressFeeRecon/GenerateEstimateSummary',
    method: 'post',
    data: data
  })
}
// 推送nc凭证
const PushExpressFeeToNC = function(data) {
  return request({
    url: 'nc/ExpressFeeRecon/PushExpressFeeToNC',
    method: 'post',
    data: data
  })
}
// 更新明细
const UpdateEstimateHeaderById = function(data) {
  return request({
    url: 'nc/ExpressFeeRecon/UpdateEstimateHeaderById',
    method: 'post',
    data: data
  })
}
export default{ ImportLogisticsBill, AddFreightEstimate, SummaryReportFreightEstimate, UpdateEstimateHeaderById, DeleteFreightEstimate, SubmitTONC, SubmitTOSRM, PushExpressFeeToNC, GenerateEstimateSummary }

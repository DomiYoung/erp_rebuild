import request from '@/utils/request'

// 确认账单
const VerifyStorgeLogisticsBillData = function (data) {
  return request({
    url: '/erp/StorgeLogistics/VerifyStorgeLogisticsBillData',
    method: 'post',
    data: data
  })
}

// 同步费用单
const SaveStorgeLogisticsBillData = function (data) {
  return request({
    url: '/erp/StorgeLogistics/SaveStorgeLogisticsBillData',
    method: 'post',
    data: data
  })
}

const NcStorageLogisticsExpenseCalculate = function (data) {
  return request({
    url: 'LogisticsExpense/NcStorageLogisticsExpenseCalculate',
    method: 'post',
    data: data
  })
}


// 推送SRM
const SubmitTOSRM = function (data) {
  return request({
    url: '/erp/StorgeLogistics/SubmitTOSRM',
    method: 'post',
    data: data
  })
}

// 推送NC
const SubmitTONC = function (data) {
  return request({
    url: '/erp/StorgeLogistics/SubmitTONC',
    method: 'post',
    data: data
  })
}

// 仓储物流费用-同步预估账单
const SyncLogisticsMonthlyEstimateBill = function (data) {
  return request({
    url: '/LogisticsExpense/SyncLogisticsMonthlyEstimateBill',
    method: 'post',
    data: data
  })
}
// 仓储物流费用-删除账单数据
const DeleteLogisticsExpenseBill = function (data) {
  return request({
    url: '/LogisticsExpense/DeleteLogisticsExpenseBill',
    method: 'post',
    data: data
  })
}

export default {
  VerifyStorgeLogisticsBillData,
  SaveStorgeLogisticsBillData,
  SubmitTOSRM,
  SubmitTONC,
  SyncLogisticsMonthlyEstimateBill,
  DeleteLogisticsExpenseBill,
  NcStorageLogisticsExpenseCalculate
}

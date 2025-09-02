import request from '@/utils/request'

// 物流赔付账单
export function GetCompensationBillPageList(data) {
  return request({
    url: 'CompensationManagement/GetCompensationBillPageList',
    method: 'get',
    params: data
  })
}

// 发起核账
export function InitiateAudit(data) {
  return request({
    url: 'CompensationManagement/InitiateAudit',
    method: 'post',
    data
  })
}

// 完成核账
export function CompleteAudit(data) {
  return request({
    url: 'CompensationManagement/CompleteAudit',
    method: 'post',
    data
  })
}

// 更新账单
export function ImportCompensationBill(data) {
  return request({
    url: 'CompensationManagement/ImportCompensationBill',
    method: 'post',
    data
  })
}

// 结算完成
export function SettlementCompleted(data) {
  return request({
    url: 'CompensationManagement/SettlementCompleted',
    method: 'post',
    data
  })
}

// 导出账单
export function ExportLogisticsCompensationBillList(data) {
  return request({
    url: 'CompensationManagement/ExportLogisticsCompensationBillList',
    method: 'get',
    params: data
  })
}

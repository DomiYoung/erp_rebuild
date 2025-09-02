import request from '@/utils/request'

// 运费账单
export function GetCompensationFreightBillPageList(data) {
  return request({
    url: 'CompensationManagement/GetCompensationFreightBillPageList',
    method: 'get',
    params: data
  })
}

// 确认运费账单
export function ConfirmCompensationFreightBill(data) {
  return request({
    url: 'CompensationManagement/ConfirmCompensationFreightBill',
    method: 'post',
    data
  })
}

// 保存运费账单
export function SaveCompensationFreightBill(data) {
  return request({
    url: 'CompensationManagement/SaveCompensationFreightBill',
    method: 'post',
    data
  })
}

// 【确认账单】后，触发对账
export function StartRecon(data) {
  return request({
    url: 'recon/Reconciliation/StartRecon?' + 'aBillId=' + data.aBillId + '&bBillId=' + data.bBillId + '&aBillType=' + data.aBillType + '&bBillTypeB=' + data.bBillTypeB + '&reconBillId=' + data.reconBillId + '&reconType=' + data.reconType,
    method: 'post'
  })
}

import request from '@/utils/request'

export function disableInternalServiceFeeRule(params) {
  return request({
    url: '/erp/Documents/Disable',
    method: 'post',
    params
  })
}

export function GetInternalCompanyList(params) {
  return request({
    url: '/erp/InternalServiceFeeRule/GetInternalCompanyList',
    method: 'post',
    params
  })
}

export function ManualModifyAccrual(params) {
  return request({
    url: '/erp/InternalServiceFeeRule/ManualModifyAccrual',
    method: 'post',
    data: params
  })
}

// 推送预记账
export function PushPreAccount(params) {
  return request({
    url: '/erp/InternalServiceFee/Push',
    method: 'post',
    data: params
  })
}

// 批量计提
export function BatchAccrual(params) {
  return request({
    url: '/erp/InternalServiceFee/BatchAccrual',
    method: 'post',
    data: params
  })
}

// 保存预记账
export function SavePreAccount(params) {
  return request({
    url: '/erp/Documents/SaveDocument',
    method: 'post',
    data: params
  })
}

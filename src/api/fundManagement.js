import request from '@/utils/request'

// 合计金额和数量
export function TmsIncomeClaimTotal(data) {
  return request({
    url: 'nc/TmsIncomeWriteOff/TmsIncomeClaimTotal',
    method: 'post',
    data: data
  })
}

// 批量认领的保存
export function BatchClaimSave(data) {
  return request({
    url: 'nc/TmsIncomeClaim/BatchClaimSave',
    method: 'post',
    data: data
  })
}

// 批量暂收款的保存
export function BatchTemporaryReceipts(data) {
  return request({
    url: 'nc/TmsIncomeWriteOff/BatchTemporaryReceipts',
    method: 'post',
    data: data
  })
}

// 暂收款的保存
export function ReClaimSave(data) {
  return request({
    url: 'nc/TmsIncomeWriteOff/ReClaimSave',
    method: 'post',
    data: data
  })
}

export function GetTmsClassification(data) {
  return request({
    url: 'nc/TmsBusinessClassify/GetTmsClassification',
    method: 'get',
    params: data
  })
}

// 批量暂收款推送NC (Auth)-》红冲再认领
export function BatchWriteOffDataToNC(data) {
  return request({
    url: 'nc/TmsIncomeWriteOff/BatchWriteOffDataToNC',
    method: 'post',
    data: data
  })
}

// 根据店铺获取数据
export function GetClaimByShopNo(data) {
  return request({
    url: 'nc/TmsIncomeClaim/GetClaimByShopNo',
    method: 'get',
    params: data
  })
}

// 不推送nc
export function UpdateNcPostNo(data) {
  return request({
    url: 'nc/TmsIncomeWriteOff/UpdateNcPostNo',
    method: 'post',
    data: data
  })
}

// 收款流水根据银行账号获取店铺
export function GetShopByBankNo(data) {
  return request({
    url: 'nc/Query/GetSingleById',
    method: 'post',
    data: data
  })
}

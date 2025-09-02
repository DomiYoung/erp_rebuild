import request from '@/utils/request'

// 保存并提交包含保存
export function SaveAndPush(data) {
  return request({
    url: '/ZtcTransferInventory/SaveAndPush',
    method: 'post',
    data: data
  })
}

// 设置财务单价
export function SaveOutOrderPrice(data) {
  return request({
    url: '/ZtcTransferInventory/SaveOutOrderPrice',
    method: 'post',
    data: data
  })
}

// 推送出库单
export function PushZtcOutOrderToNC(data) {
  return request({
    url: '/ZtcTransferInventory/PushZtcOutOrderToNC',
    method: 'post',
    data: data
  })
}

// 生成NC推送单
export function CreatZtcOutOrder(data) {
  return request({
    url: '/ZtcTransferInventory/CreatZtcOutOrder',
    method: 'post',
    data: data
  })
}

// 生成
export function GenerateGapData(data) {
  return request({
    url: '/ZtcTransferInventory/GenerateGapData',
    method: 'post',
    data: data
  })
}


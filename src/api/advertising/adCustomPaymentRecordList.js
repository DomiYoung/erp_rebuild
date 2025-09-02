import request from '@/utils/request'

// 取消收款认领
const CancelReceive = function(data) {
  return request({
    url: 'hr/CustomPaymentRecord/CancelReceive',
    method: 'post',
    data: data
  })
}

// 无需认领
const NoneedReceive = function(data) {
  return request({
    url: 'hr/CustomPaymentRecord/NoneedReceive',
    method: 'post',
    data: data
  })
}
// 取消无需认领
const CancelNoneedReceive = function(data) {
  return request({
    url: 'hr/CustomPaymentRecord/CancelNoneedReceive',
    method: 'post',
    data: data
  })
}
// 修改备注
const UpdateClaimedMemo = function(data) {
  return request({
    url: 'hr/CustomPaymentRecord/UpdateClaimedMemo',
    method: 'post',
    data: data
  })
}
export default {
  CancelReceive,
  NoneedReceive,
  CancelNoneedReceive,
  UpdateClaimedMemo
}

import request from '@/utils/request'

/**
 * 关账
 * @param {Object} data - Query parameters
 * @returns {Promise} - API response promise
 */
export function Close(data) {
  return request({
    url: 'recon/ClosingRecords/Close',
    method: 'post',
    data
  })
}

// 补充单号
export function SetOrder(data) {
  return request({
    url: 'recon/ReconAlipayBillingOrder/SetOrder',
    method: 'post',
    data
  })
}

// 更新单号
export function SyncOrder(data) {
  return request({
    url: 'recon/ReconAlipayBillingOrder/SyncOrder',
    method: 'post',
    data
  })
}
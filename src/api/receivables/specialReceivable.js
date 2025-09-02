import request from '@/utils/request'

/**
 * 同步预收款
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function SyncReserve(data) {
  return request({
    url: '/recon/specialReceivable/SyncReserve',
    method: 'post',
    data
  })
}

/**
 * 推送预收款
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function Push(data) {
  return request({
    url: '/recon/specialReceivable/Push',
    method: 'post',
    data
  })
}

/**
 * 分配预收款
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function Allocation(data) {
  return request({
    url: '/recon/specialReceivable/Allocation',
    method: 'post',
    data
  })
}

/**
 * 更新大额退款
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function UpdatelargeRefunds(data) {
  return request({
    url: '/recon/specialReceivable/UpdatelargeRefunds',
    method: 'post',
    data
  })
}

/**
 * 导入预收款
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function Import(data) {
  return request({
    url: '/recon/specialReceivable/Import',
    method: 'post',
    data
  })
}

/**
 * 删除
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function Delete(data) {
  return request({
    url: '/recon/specialReceivable/Delete',
    method: 'post',
    data
  })
}

/**
 * 删除明细
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function DeleteDetail(data) {
  return request({
    url: '/recon/specialReceivable/DeleteDetail',
    method: 'post',
    data
  })
}

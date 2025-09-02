import request from '@/utils/request'

/**
 * 完全对账/临时对账
 * @param {Object} data - Query parameters
 * @returns {Promise} - API response promise
 */
export function ManualRecon(data) {
  return request({
    url: 'recon/ShopSales/ManualRecon',
    method: 'post',
    data
  })
}

/**
 * 调整为全部核销
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function ConfirmMatch(data) {
  return request({
    url: 'recon/ShopSales/ConfirmMatch',
    method: 'post',
    data
  })
}

/**
 * 设置备注
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function SetRemark(data) {
  return request({
    url: 'recon/ShopSales/SetRemark',
    method: 'post',
    data
  })
}

/**
 * 调整品牌
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function SetBrand(data) {
  return request({
    url: 'recon/ShopSales/SetBrand',
    method: 'post',
    data
  })
}

/**
 * 今日对账
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function RunToday(data) {
  return request({
    url: 'recon/ShopSales/RunToday',
    method: 'post',
    data
  })
}

/**
 * 更新TK
 * @param {Object} data - Request data
 * @returns {Promise} - API response promise
 */
export function UpdateTK(data) {
  return request({
    url: 'recon/ShopSales/UpdateTK',
    method: 'post',
    data
  })
}

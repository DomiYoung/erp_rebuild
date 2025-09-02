import request from '@/utils/request'

/**
 * @description 检查创建数据
 * @param {Object} params 请求参数
 * @returns 
 */
export const CheckCreateData = (params) => {
  return request({
    url: '/invoice/OnlineInvoiceApplication/CheckCreateData',
    method: 'post',
    data: params
  })
}

/**
 * @description 删除数据
 * @param {Object} params 请求参数
 * @returns 
 */
export const Delete = (params) => {
  return request({
    url: '/invoice/ErpaInvoiceApplication/Delete',
    method: 'post',
    data: params
  })
}


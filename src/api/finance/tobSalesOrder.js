/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-04-16 14:20:14
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-04-16 14:21:24
 * @FilePath: /oak/src/api/finance/tobSalesOrder.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// tob销售订单详情--处理差异
export function ProcessData(data) {
  return request({
    url: 'nc/ToBOrder/ProcessData',
    method: 'post',
    data
  })
}

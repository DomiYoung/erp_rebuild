/*
 * @Author: yangtao yangtao@shjinjia.com.cn
 * @Date: 2024-04-19 16:27:37
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-04-19 16:28:40
 * @FilePath: \oak\src\api\finance\skuStandardQuotation.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// 物料标准成本
import request from '@/utils/request'

// 批量生成物料标准成本
export function BatchCreateProductPrice(data) {
  return request({
    url: 'erp/ProductQuotation/BatchCreateProductPrice',
    method: 'post',
    data
  })
}

export function SaveDocument(data) {
  return request({
    url: 'erp/Documents/SaveDocument',
    method: 'post',
    data
  })
}

// 获取物料标准成本详情
export function GetDetail(data) {
  return request({
    url: 'erp/ProductQuotation/GetDetail',
    method: 'get',
    params: data
  })
}

// 预估成本查询
export function GetEstimateCostPrice(data) {
  return request({
    url: 'erp/ProductQuotation/GetEstimateCostPrice',
    method: 'post',
    data
  })
}


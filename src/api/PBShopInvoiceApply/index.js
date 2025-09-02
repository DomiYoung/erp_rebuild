/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-13 14:00:20
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-06-06 18:22:16
 */
import request from '@/utils/request'

// 申请开票
export function Create(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/Create',
    method: 'post',
    data
  })
}

// 删除对账单
export function DeleteDocRecon(data) {
  return request({
    url: 'recon/PBShopBill/DeleteDocRecon',
    method: 'post',
    data
  })
}


// 执行对账
export function StartDocRecon(data) {
  return request({
    url: 'recon/PBShopBill/StartDocRecon',
    method: 'post',
    data
  })
}

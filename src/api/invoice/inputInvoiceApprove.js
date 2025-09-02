/*
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-09-05 16:41:12
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-09-05 17:13:40
 * @FilePath: \oak\src\api\invoice\inputInvoiceApprove.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 推送预计账
export function PostPreBill(data) {
  return request({
    url: '/invoice/InputInvoice/PostPreBill',
    method: 'post',
    data
  })
}

// 上传发票获取OCR数据
export function GetOCRCheckInfo(data) {
  return request({
    url: '/invoice/InputInvoice/GetOCRCheckInfo',
    method: 'post',
    data
  })
}

// 根据渠道获取费用类型
export function GetIncomeExpenseDropDownList(data) {
  return request({
    url: 'ApiCommon/GetIncomeExpenseDropDownList',
    method: 'get',
    params: data
  })
}
// 达人佣金进项发票池--推送预计账
export function PostTrackListToPreBill(data) {
  return request({
    url: 'invoice/InputInvoice/PostTrackListToPreBill',
    method: 'post',
    data
  })
}
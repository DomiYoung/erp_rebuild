/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-03-24 15:17:09
 * @LastEditors: WangQi
 * @LastEditTime: 2021-08-25 14:20:25
 */
import { GetBaseData } from '@/api/common' // 请求公共base数据
import { Message } from 'element-ui'

// base下拉列表
export function getBaseData() {
  return GetBaseData({
    codetypes:
    'paid_account_pay,payment_form_type,currency,bpm_approval_status,payment_request_status,paid_type,purchase_settle_invoice_status,invoice_type,kol_service_type,paid_account_kol,kol_invoice_ratio,biz_customer_type' })
    .then(response => {
      if (response.data.res_status_code === '0') {
        return response.data.res_content
      } else {
        Message({
          type: 'error',
          message: response.data.res_message
        })
      }
    })
}

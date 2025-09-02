/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-02-20 18:15:21
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-04-23 17:24:48
 * @FilePath: /oak/src/api/financeAccounting/NCVoucherAccount.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

export function PushDataToNc(data) {
  return request({
    url: '/nc/AccountingVoucher/PushDataToNc',
    method: 'post',
    data
  })
}

// 删除选中的凭证
export function DeleteSelectVoucherList(data) {
  return request({
    url: '/nc/AccountingVoucher/DeleteSelectVoucherList',
    method: 'post',
    data
  })
}


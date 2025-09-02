/*
 * @Author: etong
 * @Date: 2022-03-17 16:40:36
 * @LastEditTime: 2022-03-17 16:40:37
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\sqAffair\AbnormalPackageOrder.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 获取退货申请列表
export function AbnormalPackageProcessBatch(data) {
  return request({
    url: 'erp/AbnormalPackage/AbnormalPackageProcessBatch',
    method: 'post',
    data
  })
}

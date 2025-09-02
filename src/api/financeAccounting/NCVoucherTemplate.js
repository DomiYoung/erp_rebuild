/*
 * @Author: yangtao yangtao123
 * @Date: 2024-08-18 17:36:27
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-08-22 13:21:31
 * @FilePath: \oak\src\api\financeAccounting\NCVoucherTemplate.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// /api/nc/AccountingVoucher/Save 帮我写一个post请求
import request from '@/utils/request'

// 保存 凭证模板
export function Save(data) {
  return request({
    url: '/nc/AccountingVoucher/Save',
    method: 'post',
    data
  })
}

// 获取凭证模板详情
export function GetVoucherTemplateById(data) {
  return request({
    url: '/nc/AccountingVoucher/GetVoucherTemplateById',
    method: 'get',
    params: data
  })
}

// 获取凭证模板字段列表
export function GetVoucherFieldList(data) {
  return request({
    url: '/nc/AccountingVoucher/GetVoucherFieldList',
    method: 'post',
    data
  })
}

// 获取凭证业务字段列表
export function GetSelectVoucherFieldList(data) {
  return request({
    url: '/nc/AccountingVoucher/GetSelectVoucherFieldList',
    method: 'post',
    data
  })
}

// 启用/禁用 凭证模板
export function ToggleStatus(data) {
  return request({
    url: '/nc/AccountingVoucher/ToggleStatus',
    method: 'post',
    data
  })
}

// 删除 凭证模板
export function DeleteVoucherTemplate(data) {
  return request({
    url: '/nc/AccountingVoucher/DeleteVoucherTemplate',
    method: 'post',
    data
  })
}

// 导出 凭证模板
export function Export(data) {
  return request({
    url: '/nc/NCVoucherTemplateBatchExport/Export',
    method: 'post',
    responseType: 'blob',
    data
  })
}

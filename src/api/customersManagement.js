/*
 * @Author: etong
 * @Date: 2020-09-17 16:47:30
 * @LastEditTime: 2021-06-08 13:44:23
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\customersManagement.js
 * Think first, Program later
 */
// 客商一览

import request from '@/utils/request'
// 客商一览
export function GetMerchantListByCondition(data) {
  return request({
    url: 'Merchant/GetMerchantListByCondition',
    method: 'get',
    params: data
  })
}
// 用名称模糊匹配客商主体
export function GetMerchantByName(data) {
  return request({
    url: 'Merchant/GetMerchantByName',
    method: 'get',
    params: data
  })
}

// 客商业务明细一览
export function GetMerchantDetailListByCondition(data) {
  return request({
    url: 'Merchant/GetMerchantDetailListByCondition',
    method: 'get',
    params: data
  })
}
// 客商转换
export function ChangeCustomerTypeById(data) {
  return request({
    url: 'erp/CompanyArchive/ChangeCustomerTypeById',
    method: 'post',
    data: data
  })
}

// 编辑客商信息
export function EditMerchantInfo(data) {
  return request({
    url: 'Merchant/EditMerchantInfo',
    method: 'post',
    data: data
  })
}
// 推送客商
export function PushMerchantInfoToNc(data) {
  return request({
    url: 'Merchant/PushMerchantInfoToNc',
    method: 'post',
    data: data
  })
}

// 合并客商
export function RequestMergeCustomer(data) {
  return request({
    url: 'Merchant/RequestMergeCustomer',
    method: 'post',
    data: data
  })
}

// 客商历史数据
export function GetMerchantRecordListByCondition(data) {
  return request({
    url: 'Merchant/GetMerchantRecordListByCondition',
    method: 'get',
    params: data
  })
}

// 获取客商信用代码
export function GetCreditCodeByName(data) {
  return request({
    url: 'Merchant/GetCreditCodeByName',
    method: 'get',
    params: data
  })
}


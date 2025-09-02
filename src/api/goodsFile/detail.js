/*
 * @Author: etong
 * @Date: 2022-12-19 13:46:35
 * @LastEditTime: 2023-09-13 13:36:39
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\api\goodsFile\detail.js
 * Think first, Program later
 */
import request from '@/utils/request'

export function Disable(data) {
  const {
    module = 'erp', params
  } = data
  return request({
    url: module + '/Documents/Disable',
    method: 'post',
    data: params
  })
}

export function Enable(data) {
  const {
    module = 'erp', params
  } = data
  return request({
    url: module + '/Documents/Enable',
    method: 'post',
    data: params
  })
}

export function Nullify(data) {
  return request({
    url: 'erp/ChangeApplyOrder/Nullify',
    method: 'post',
    data
  })
}

export function DelProductSku(data) {
  const {
    module = 'erp', params
  } = data
  return request({
    url: module + '/ProductSku/DelProductSku',
    method: 'post',
    data: params
  })
}

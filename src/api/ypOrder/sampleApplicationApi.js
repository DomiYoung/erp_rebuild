/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-02-14 17:20:36
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-05-20 11:09:15
 * @FilePath: /oak/src/api/ypOrder/sampleApplicationApi.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 获取目的-用途列表层级
export function GetPurposeUseList(data) {
  return request({
    url: 'maple/GoodsSampleConfig/GetPurposeUseList',
    method: 'post',
    data
  })
}

// 导入商品
export function ImportGoods(data) {
  return request({
    url: 'maple/GoodsSampleApply/ImportGoods',
    method: 'post',
    data
  })
}

// 校验手机号码和地址
export function CheckMobileAndAddress(data) {
  return request({
    url: 'maple/GoodsSampleApply/CheckMobileAndAddress',
    method: 'post',
    data
  })
}

// 保存 (Auth)
export function Save(data) {
  return request({
    url: 'maple/GoodsSampleApply/Save',
    method: 'post',
    data
  })
}

// 提交审核
export function SubmitApprove(data) {
  return request({
    url: 'maple/GoodsSampleApply/SubmitApprove',
    method: 'post',
    data
  })
}

// 删除样品申请单
export function Delete(data) {
  return request({
    url: 'maple/GoodsSampleApply/Delete',
    method: 'post',
    data
  })
}

// 下推订单
export function PushOrder(data) {
  return request({
    url: 'maple/GoodsSampleApply/PushOrder',
    method: 'post',
    data
  })
}

// 导入地址与商品
export function ImportAddressAndGoods(data) {
  return request({
    url: 'maple/GoodsSampleApply/ImportAddressAndGoods',
    method: 'post',
    data
  })
}

// 解析地址
export function ResolveAddress(data) {
  return request({
    url: 'erp/SmartAddress/ResolveAddress',
    method: 'get',
    params: data
  })
}

// 获取部门通过用户 (Auth)
export function GetDepartmentIdsByUserId(data) {
  return request({
    url: 'erp/Department/GetDepartmentIdsByUserId',
    method: 'get',
    params: data
  })
}


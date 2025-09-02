/*
 * @Author: etong
 * @Date: 2022-02-08 17:04:36
 * @LastEditTime: 2022-02-28 17:24:43
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\sellerListNew.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 获取客户分销一览请求接口
export function GetSellerListByCondition(data) {
  return request({
    url: 'FXAnalysis/GetSellerListByCondition',
    method: 'get',
    params: data
  })
}

// 新增分销平台客户一览数据
export function AddSeller(data) {
  return request({
    url: '/FXPlatformCustomers/SaveSeller',
    method: 'post',
    data
  })
}

// 3.分销平台客户一览---详情分销客户
export function GetSellerById(data) {
  return request({
    url: '/FXPlatformCustomers/GetSellerById',
    method: 'get',
    params: data
  })
}

// 驳回审批
export function RejectFXSeller(data) {
  return request({
    url: '/FXPlatformCustomers/RejectFXSeller',
    method: 'post',
    data
  })
}

// 通过审核
export function ApprovalFXSeller(data) {
  return request({
    url: '/FXPlatformCustomers/ApprovalFXSeller',
    method: 'post',
    data
  })
}

// 停用操作
export function StopFXSeller(data) {
  return request({
    url: '/FXPlatformCustomers/StopFXSeller',
    method: 'post',
    data
  })
}

// 启用操作
export function StartFXSeller(data) {
  return request({
    url: '/FXPlatformCustomers/StartFXSeller',
    method: 'post',
    data
  })
}

// 删除分销客户
export function DeleteSeller(data) {
  return request({
    url: '/FXPlatformCustomers/DeleteSeller',
    method: 'post',
    data
  })
}

// 合同变更记录
export function GetChangeRecord(data) {
  return request({
    url: '/FXPlatformCustomers/GetChangeRecord',
    method: 'get',
    params: data
  })
}


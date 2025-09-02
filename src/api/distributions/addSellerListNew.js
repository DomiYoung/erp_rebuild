/*
 * @Author: etong
 * @Date: 2022-02-22 17:55:11
 * @LastEditTime: 2022-02-28 16:26:47
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\distributions\addSellerListNew.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 弹出框点击确认时校验
export function CheckPayAccount(data) {
  return request({
    url: 'FXPlatformCustomers/CheckPayAccount',
    method: 'post',
    data: data
  })
}

// 弹出框获取合同信息
export function GetRelationContract(data) {
  return request({
    url: 'FXPlatformCustomers/GetRelationContract',
    method: 'get',
    params: data
  })
}

// 获取打款关系数据源
export function GetCompanyRelation(data) {
  return request({
    url: 'FXPlatformCustomers/GetCompanyRelation',
    method: 'get',
    params: data
  })
}

// 删除合同关联关系校验
export function CheckDeleteRelationContract(data) {
  return request({
    url: 'FXPlatformCustomers/CheckDeleteRelationContract',
    method: 'post',
    data: data
  })
}


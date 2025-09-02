/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-01 09:59:32
 * @LastEditors: etong
 * @LastEditTime: 2020-12-23 15:45:18
 */

import request from '@/utils/request'

// 查询列表
const GetGroupTargetApprovalList = function (data) {
  return request({
      url: 'BcstTargetOutput/GetGroupTargetApprovalList',
      method: 'get',
      params: data
  })
}

// 大组组列表
const GetBigGroupList = function (data) {
  return request({
      url: 'BcstTargetOutput/GetBigGroupList',
      method: 'get',
      params: data
  })
}

// 获取组当前目标销售额
const GetGroupNowTargetSaleList = function (data) {
  return request({
      url: 'BcstTargetOutput/GetGroupNowTargetSaleList',
      method: 'get',
      params: data
  })
}

// 更新组目标状态
const UpdateGroupTargetStatus = function (data) {
  return request({
      url: 'BcstTargetOutput/UpdateGroupTargetStatus',
      method: 'get',
      params: data
  })
}


  
export default{
    GetGroupTargetApprovalList,
    GetBigGroupList,
    GetGroupNowTargetSaleList,
    UpdateGroupTargetStatus
}
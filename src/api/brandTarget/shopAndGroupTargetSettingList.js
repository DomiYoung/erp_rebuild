/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-23 13:38:03
 * @LastEditors: etong
 * @LastEditTime: 2020-12-24 23:35:00
 */

import request from '@/utils/request'

//小组
const GetGroupTargetList = function (data) {
  return request({
    url: 'BcstTargetOutput/GetGroupTargetList',
    method: 'get',
    params: data
  })
}
// 小组导出
const ExportGroupTargetList = function (data) {
    return request({
      url: 'BcstTargetOutput/ExportGroupTargetList',
      method: 'get',
      params: data
    })
  }
  
//小组详情
const GetCrewDetailList = function (data) {
  return request({
    url: 'BcstTargetOutput/GetCrewDetailList',
    method: 'get',
    params: data
  })
}
// 小组详情导出
const ExportCrewDetailList = function (data) {
    return request({
      url: 'BcstTargetOutput/ExportCrewDetailList',
      method: 'get',
      params: data
    })
  }
// 列表
  const GetShopOrCrewDetailList = function (data) {
    return request({
      url: 'BcstTargetOutput/GetShopOrCrewDetailList',
      method: 'get',
      params: data
    })
  }
  // 详情导出
  const ExportShopOrCrewDetailList = function (data) {
    return request({
      url: 'BcstTargetOutput/ExportShopOrCrewDetailList',
      method: 'get',
      params: data
    })
  }

export default {
    GetGroupTargetList,
    ExportGroupTargetList,
    GetCrewDetailList,
    ExportCrewDetailList,
    GetShopOrCrewDetailList,
    ExportShopOrCrewDetailList
}
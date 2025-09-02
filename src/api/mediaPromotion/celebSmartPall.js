/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-12-20 10:55:30
 * @LastEditors: your name
 * @LastEditTime: 2022-12-23 14:24:34
 */
import request from '@/utils/request'

// 导出列表
const ExportCelebSmartPallPageList = function(data) {
  return request({
    url: 'celeb/CelebPromote/ExportCelebSmartPallPageList',
    method: 'get',
    params: data,
    responseType: 'blob'
  })
}
// 列表查询
const GetCelebSmartPallPageList = function(data) {
  return request({
    url: 'celeb/CelebPromote/GetCelebSmartPallPageList',
    method: 'get',
    params: data
  })
}
// 保存修改结算周期、返佣金额、状态
const ModifyCommission = function(data) {
  return request({
    url: 'celeb/CelebPromote/ModifyCommission',
    method: 'post',
    data: data
  })
}
const AdUnitUpload = function(data) {
  return request({
    url: '/CelebPromote/AdUnitUpload',
    method: 'post',
    data: data
  })
}
// // 列表查询
const GetCelebSmartPallDetailPageList = function(data) {
  return request({
    url: 'celeb/CelebPromote/GetCelebSmartPallDetailPageList',
    method: 'get',
    params: data
  })
}
export default {
  ExportCelebSmartPallPageList,
  GetCelebSmartPallPageList,
  ModifyCommission,
  AdUnitUpload,
  GetCelebSmartPallDetailPageList
}

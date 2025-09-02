/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-01-18 17:45:39
 * @LastEditors: WangQi
 * @LastEditTime: 2022-02-10 15:14:42
 */
import request from '@/utils/request'
// 推广看板详情列表
const GetAllBillBoard = function(data) {
  return request({
    url: 'CelebPromote/GetAllBillBoard',
    method: 'get',
    params: data
  })
}
// 推广看板详情列表
const GetBillBoardResponses = function(data) {
  return request({
    url: 'CelebPromote/GetBillBoardResponses',
    method: 'get',
    params: data
  })
}
// 品牌下拉列表
const GetBrandProducts = function(data) {
  return request({
    url: 'CelebPromote/GetBrandProducts',
    method: 'get',
    params: data
  })
}
// 推广平台下拉列表
const GetBrandPlateformDropDownList = function(data) {
  return request({
    url: 'CelebPromote/GetBrandPlateformDropDownList',
    method: 'get',
    params: data
  })
}
// 导出
const ExportBrand = function(data) {
  return request({
    url: 'CelebPromote/ExportBrand',
    method: 'post',
    data: data
  })
}
export default {
  GetAllBillBoard,
  GetBillBoardResponses,
  GetBrandProducts,
  GetBrandPlateformDropDownList,
  ExportBrand,
}


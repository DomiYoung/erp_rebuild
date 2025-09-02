/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-22 16:49:58
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-07 18:56:58
 */
import request from '@/utils/request'

// CelebPromote/GetPromoteHeatNeedsInfo ：获取投放需求列表
export function GetPromoteHeatNeedsInfo(data) {
  return request({
    url: 'CelebPromote/GetPromoteHeatNeedsInfo',
    method: 'get',
    params: data
  })
}

// CelebPromote / ExportPromoteHeatNeedsInfo ：导出投放需求数据
export function ExportPromoteHeatNeedsInfo(data) {
  return request({
    url: 'CelebPromote/ExportPromoteHeatNeedsInfo',
    method: 'get',
    params: data
  })
}

// CelebPromote / EditPromoteHeatNeedsInfo ：编辑投放需求数据
export function EditPromoteHeatNeedsInfo(data) {
  return request({
    url: 'CelebPromote/EditPromoteHeatNeedsInfo',
    method: 'post',
    data
  })
}

// CelebPromote / GetPromoteHeatResult 获取投放数据效果列表
export function GetPromoteHeatResult(data) {
  return request({
    url: 'CelebPromote/GetPromoteHeatResult',
    method: 'get',
    params: data
  })
}

// CelebPromote / GetPromoteHeatResultDetail 获取投放数据效果列表
export function GetPromoteHeatResultDetail(data) {
  return request({
    url: 'CelebPromote/GetPromoteHeatResultDetail',
    method: 'get',
    params: data
  })
}

// CelebPromote / ExportPromoteHeatResult   导出投放数据效果列表
export function ExportPromoteHeatResult(data) {
  return request({
    url: 'CelebPromote/ExportPromoteHeatResult',
    method: 'get',
    params: data
  })
}

// CelebPromote / EditPromoteHeatResultDetail   编辑投放数据
export function EditPromoteHeatResultDetail(data) {
  return request({
    url: 'CelebPromote/EditPromoteHeatResultDetail',
    method: 'post',
    data
  })
}
// DOU+加热明细认领异常获取列表
export function GetCelebPromoteDouHeatPageList(data) {
  return request({
    url: 'celeb/CelebPromote/GetCelebPromoteDouHeatPageList',
    method: 'get',
    params: data
  })
}
// DOU+加热明细认领异常导出
export function ExportCelebPromoteDouHeatList(data) {
  return request({
    url: 'celeb/CelebPromote/ExportCelebPromoteDouHeatList',
    method: 'get',
    params: data,
    responseType: 'blob'
  })
}
// 手动设置DOU+费用明细认领
export function AddShopAndGoodsToHeatNeeds(data) {
  return request({
    url: 'celeb/CelebPromote/AddShopAndGoodsToHeatNeeds',
    method: 'post',
    data
  })
}
// 查询视频授权对接表
export function GetPomoteAuthorizeInfo(data) {
  return request({
    url: 'CelebPromote/GetPomoteAuthorizeInfo',
    method: 'get',
    params: data
  })
}
// 导出视频授权对接表
export function ExportPomoteAuthorizeInfo(data) {
  return request({
    url: 'CelebPromote/ExportPomoteAuthorizeInfo',
    method: 'get',
    params: data
  })
}
// 查看视频授权对接详情
export function GetPomoteAuthorizeEditInfo(data) {
  return request({
    url: 'CelebPromote/GetPomoteAuthorizeEditInfo',
    method: 'get',
    params: data
  })
}
// 保存视频授权
export function EditPomoteAuthorizeInfo(data) {
  return request({
    url: 'CelebPromote/EditPomoteAuthorizeInfo',
    method: 'post',
    data
  })
}

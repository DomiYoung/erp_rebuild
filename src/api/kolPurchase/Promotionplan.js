import request from '@/utils/request'

// 推广计划导入
export function ImportPromotePlan(data) {
  return request({
    url: 'celeb/CelebPromoteProject/ImportPromotePlan',
    method: 'post',
    data
  })
}

// 人员指标导入
export function ImportPersonnelIndex(data) {
  return request({
    url: 'celeb/CelebPromoteProject/ImportPersonnelIndex',
    method: 'post',
    data
  })
}

// 推广计划导入
export function GetPromotePlanList(data) {
  return request({
    url: 'celeb/CelebPromoteProject/GetPromotePlanList',
    method: 'get',
    params: data
  })
}

// 人员指标详情
export function GetPersonnelIndexList(data) {
  return request({
    url: 'celeb/CelebPromoteProject/GetPersonnelIndexList',
    method: 'get',
    params: data
  })
}

// 作废、关闭
export function StatusChanges(data) {
  return request({
    url: 'celeb/CelebPromoteProject/StatusChanges',
    method: 'post',
    data
  })
}

// 内容标签详情 /api/celeb/CelebPromoteProject/GetContentLabelList
export function GetContentLabelList(data) {
  return request({
    url: 'celeb/CelebPromoteProject/GetContentLabelList',
    method: 'get',
    params: data
  })
}

// 获取内容形式树形结构 /api/celeb/CelebPromoteWorkRecord/GetCooperationTypeTree
export function GetCooperationTypeTree(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetCooperationTypeTree',
    method: 'get',
    params: data
  })
}


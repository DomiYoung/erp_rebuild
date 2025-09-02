import request from '@/utils/request'
// AP看板列表
export const APMarketingBoardCost = function(data) {
  return request({
    url: 'celeb/APMarketingBoardCost/GetAPMarketingBoard',
    method: 'post',
    data: data

  })
}

// AP看板导出
export const ExportAPMarketingBoard = function(data) {
  return request({
    url: 'celeb/APMarketingBoardCost/ExportAPMarketingBoard',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}

// AP看板详情页
export const GetCostDetailBody = function(data) {
  return request({
    url: 'celeb/APMarketingBoardCost/GetCostDetailBody',
    method: 'post',
    data: data
  })
}

// 获取更新时间
export const GetApBoardCacheUpdateTime = function(data) {
  return request({
    url: 'celeb/APMarketingBoardCost/GetApBoardCacheUpdateTime',
    method: 'get',
    params: data
  })
}


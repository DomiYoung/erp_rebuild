import request from '@/utils/request'

// 数据统计列表
export function GetPromoteCountList(data) {
  return request({
    url: 'CelebPromote/GetPromoteCountList',
    method: 'get',
    params: data
  })
}

// 品牌下拉
export function GetAllCelebPromoteBrand(data) {
  return request({
    url: 'CelebPromote/GetAllCelebPromoteBrand',
    method: 'get',
    params: data
  })
}

// 商品下拉
export function GetPromoteProductListForCount(data) {
  return request({
    url: 'CelebPromote/GetPromoteProductListForCount',
    method: 'get',
    params: data
  })
}

// 下载
export function ExportCelebDataByCond(data) {
  return request({
    url: 'CelebPromote/ExportCelebDataByCond',
    method: 'get',
    params: data
  })
}

// 媒介数据统计报表(媒介维度)列表
export function GetCelebPromoteMediaInfo(data) {
  return request({
    url: 'CelebPromote/GetCelebPromoteMediaInfo',
    method: 'get',
    params: data
  })
}

// 导出媒介数据统计报表(媒介维度)列表
export function ExportCelebPromoteMediaInfo(data) {
  return request({
    url: 'CelebPromote/ExportCelebPromoteMediaInfo',
    method: 'get',
    params: data
  })
}

// 媒介数据统计报表(商品维度)列表
export function GetCelebPromoteProductInfo(data) {
  return request({
    url: 'CelebPromote/GetCelebPromoteProductInfo',
    method: 'get',
    params: data
  })
}

// 媒介数据统计报表(商品维度-月度)列表
export function GetCelebPromoteProductMonthInfo(data) {
  return request({
    url: 'CelebPromote/GetCelebPromoteProductMonthInfo',
    method: 'get',
    params: data
  })
}

// 导出媒介数据统计报表(商品维度-月度)
export function ExportCelebPromoteProductMonthInfo(data) {
  return request({
    url: 'CelebPromote/ExportCelebPromoteProductMonthInfo',
    method: 'get',
    params: data
  })
}

// 导出媒介数据统计报表(商品维度-年度)
export function ExportCelebPromoteProductInfo(data) {
  return request({
    url: 'CelebPromote/ExportCelebPromoteProductInfo',
    method: 'get',
    params: data
  })
}


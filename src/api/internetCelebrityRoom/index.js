import request from '@/utils/request'

// 根据主页链接返回红人信息
export function SpiderCelebrityFans(data) {
  return request({
    url: 'CelebrityLibrary/SpiderCelebrityFans',
    method: 'get',
    params: data
  })
}

// 粉丝趋势
export function CelebrityPlatformFansTrendChart(data) {
  return request({
    url: 'CelebrityLibrary/CelebrityPlatformFansTrendChart',
    method: 'get',
    params: data
  })
}

// 获取红人详情带货口碑列表
export function GetHrEcomLiveScoreList(data) {
  return request({
    url: 'CelebPromote/GetHrEcomLiveScoreList',
    method: 'get',
    params: data
  })
}
// 获取推广详情带货口碑列表
export function GetEcomLiveScoreList(data) {
  return request({
    url: 'CelebPromote/GetEcomLiveScoreList',
    method: 'get',
    params: data
  })
}

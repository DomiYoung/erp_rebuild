import request from '@/utils/request'

// 查询红人平台
export function GetCelebrityPlatformList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityPlatformList',
    method: 'get',
    params: data
  })
}

// 保存红人平台
export function SaveCelebrityPlatformInfo(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityPlatformInfo',
    method: 'post',
    data: data
  })
}

// 查询红人量级配置
export function GetCelebrityPlatformLevelConfig(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityPlatformLevelConfig',
    method: 'get',
    params: data
  })
}

// 保存红人量级配置
export function SaveCelebrityPlatformLevelConfig(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityPlatformLevelConfig',
    method: 'post',
    data: data
  })
}

// 删除红人平台
export function DeleteCelebrityPlatformInfo(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityPlatformInfo',
    method: 'post',
    data: data
  })
}

// 红人平台详情
export function GetCelebrityPlatformInfo(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityPlatformInfo',
    method: 'get',
    params: data
  })
}

// 推广记录
export function GetCelebrityPromoteList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityPromoteList',
    method: 'get',
    params: data
  })
}

// 设置为主平台
export function SetMainPlatform(data) {
  return request({
    url: 'CelebrityLibrary/SetMainPlatform',
    method: 'post',
    data
  })
}

// 负责人下拉
export function GetPromoteProjectResponsible(data) {
  return request({
    url: 'CelebrityLibrary/GetPromoteProjectResponsible',
    method: 'get',
    params: data
  })
}

// 校验平台是否已经存在
export function CheckCelebrityPlatformExist(data) {
  return request({
    url: 'CelebrityLibrary/CheckCelebrityPlatformExist',
    method: 'get',
    params: data
  })
}


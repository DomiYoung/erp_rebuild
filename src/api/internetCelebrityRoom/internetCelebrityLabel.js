import request from '@/utils/request'

// 查询标签分组
export function GetCelebrityLabelInfo(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityLabelInfo',
    method: 'get',
    params: data
  })
}

// 查询分组下标签
export function GetCelebrityLabelDetail(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityLabelDetail',
    method: 'get',
    params: data
  })
}

// 保存标签分组
export function SaveCelebrityLabelGroup(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityLabelGroup',
    method: 'post',
    data: data
  })
}

// 删除标签分组
export function DeleteCelebrityLabelGroup(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityLabelGroup',
    method: 'post',
    data: data
  })
}

// 保存标签
export function SaveCelebrityLabel(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityLabel',
    method: 'post',
    data: data
  })
}

// 删除标签
export function DeleteCelebrityLabel(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityLabel',
    method: 'post',
    data: data
  })
}

// 设置红人标签
export function SaveCelebrityInfoLabel(data) {
  return request({
    url: "CelebrityLibrary/SaveCelebrityInfoLabel",
    method: "post",
    data: data
  });
}

// 查看红人标签
export function GetCelebrityInfoLabel(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityInfoLabel',
    method: 'get',
    params: data
  })
}

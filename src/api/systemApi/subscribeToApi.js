import request from '@/utils/request'
// 查询我的订阅列表
export function GetPrivateCustomizationList(data) {
  return request({
    url: 'SearchTool/GetPrivateCustomizationList',
    method: 'get',
    params: data
  })
}

// 新增我的订阅
export function AddPrivateCustomization(data) {
  return request({
    url: 'SearchTool/AddPrivateCustomization',
    method: 'post',
    data
  })
}
// 编辑我的订阅
export function UpdatePrivateCustomization(data) {
  return request({
    url: 'SearchTool/UpdatePrivateCustomization',
    method: 'post',
    data
  })
}
// 删除我的订阅
export function DeletePrivateCustomization(data) {
  return request({
    url: 'SearchTool/DeletePrivateCustomization',
    method: 'post',
    data
  })
}
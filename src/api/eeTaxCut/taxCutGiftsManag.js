// 赠品管理
import request from '@/utils/request'

// list
export function GetTagedProduct(data) {
  return request({
    url: 'EETaxCut/GetTagedProduct',
    method: 'get',
    params: data
  })
}

// 导出
export function ExportTagedProduct(data) {
  return request({
    url: 'EETaxCut/ExportTagedProduct',
    method: 'get',
    params: data
  })
}

// 导入
export function pushTagedProduct(data) {
  return request({
    url: 'EETaxCut/pushTagedProduct',
    method: 'post',
    data
  })
}

// 删除
export function DelGift(data) {
  return request({
    url: 'EETaxCut/DelGift',
    method: 'post',
    data
  })
}

// 编辑
export function UpdateTagedProduct(data) {
  return request({
    url: 'EETaxCut/UpdateTagedProduct',
    method: 'post',
    data
  })
}

// 新增 
export function AddTagedProduct(data) {
  return request({
    url: 'EETaxCut/AddTagedProduct',
    method: 'post',
    data
  })
}

// 获取标签
export function GetProductTag(data) {
  return request({
    url: 'EETaxCut/GetProductTag',
    method: 'get',
    params: data
  })
}

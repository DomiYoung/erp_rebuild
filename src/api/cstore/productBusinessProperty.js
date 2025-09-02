import request from '@/utils/request'

// 一二三级分类基础维护列表查询
export function GetProductCategoryListByCondition(data) {
  return request({
    url: 'product/GetProductCategoryListByCondition',
    method: 'get',
    params: data
  })
}

// 级联类目一级分类
export function GetBusinessProperty(data) {
  return request({
    url: 'erp/BusinessProperty/GetBusinessProperty',
    method: 'post',
    data: data
  })
}

// 获取二、三级分类
export function GetSecondBusinessProperty(data) {
  return request({
    url: 'erp/BusinessProperty/GetSecondBusinessProperty',
    method: 'post',
    data: data
  })
}

// 保存类目
export function SaveBusinessProperty(data) {
  return request({
    url: 'erp/BusinessProperty/SaveBusinessProperty',
    method: 'post',
    data: data
  })
}

// 删除类目
export function DelBusinessProperty(data) {
  return request({
    url: 'erp/BusinessProperty/DelBusinessProperty',
    method: 'post',
    data: data
  })
}

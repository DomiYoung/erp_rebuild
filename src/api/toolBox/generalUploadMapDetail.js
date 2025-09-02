import request from '@/utils/request'

// 获取映射明细
export function GetSingleById(data) {
  return request({
    url: '/bsc/Query/GetSingleById',
    method: 'post',
    data
  })
}

// 获取映射明细列表
export function GetList(data) {
  return request({
    url: '/bsc/Query/GetList',
    method: 'post',
    data
  })
}

// 获取唯一key处理方式
export function SaveTemplateAndRoleRelationship(data) {
  return request({
    url: '/SearchTool/EexcuteDataSource',
    method: 'get',
    params: data
  })
}

// 保存
export function SaveDocument(data) {
  return request({
    url: '/bsc/Documents/SaveDocument',
    method: 'post',
    data
  })
}

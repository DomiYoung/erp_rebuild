import request from '@/utils/request'

// cfda管理列表查询
export function GetCfdaInfoList(data) {
  return request({
    url: 'erp/CfdaInfo/GetCfdaInfoList',
    method: 'get',
    params: data
  })
}

// 导出cfda管理列表
export function ExportCfdaInfoList(data) {
  return request({
    url: 'erp/CfdaInfo/ExportCfdaInfoList',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}

// 导出商品cfda对应列表
export function ExportCfdaDetailList(data) {
  return request({
    url: 'erp/CfdaInfo/ExportCfdaDetailList',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}

// 商品cfda对应列表查询
export function GetCfdaDetailList(data) {
  return request({
    url: 'erp/CfdaInfo/GetCfdaDetailList',
    method: 'get',
    params: data
  })
}

// CFDA管理页面商品列表
export function GetProductInfoList(data) {
  return request({
    url: 'erp/CfdaInfo/GetProductInfoList',
    method: 'post',
    data: data
  })
}

// export function GetProductInfoList(data) {
//   return request({
//     url: 'erp/CfdaInfo/GetProductInfoList',
//     method: 'get',
//     params: data,
//     headers: { 'Content-Type': 'multipart/form-data' }
//   })
// }

// CFDA管理新增
export function SaveCfdaInfo(data) {
  return request({
    url: 'erp/CfdaInfo/SaveCfdaInfo',
    method: 'post',
    data: data
  })
}

// CFDA详情查询
export function GetCfdaInfoById(data) {
  return request({
    url: 'erp/CfdaInfo/GetCfdaInfoById',
    method: 'get',
    params: data
  })
}

// 删除CFDA
export function DeletedCfdaInfoById(data) {
  return request({
    url: 'erp/CfdaInfo/DeletedCfdaInfoById',
    method: 'post',
    data: data
  })
}

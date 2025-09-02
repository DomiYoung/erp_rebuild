import request from '@/utils/request'

// 查询供应商信用票列表
export function GetDocumentPageList(data) {
  const { module = 'erp', params } = data
  return request({
    url: module + '/Documents/GetDocumentPageList',
    method: 'get',
    params
  })
}

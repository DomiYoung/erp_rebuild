import request from '@/utils/request'

// 查询
export function GetGoodsSummaryList(data) {
    return request({
      url: 'wmsoak/GetGoodsSummaryList',
      method: 'get',
      params: data
    })
}

// 导出
export function ExportWmsGoodsSummary(data) {
  return request({
    url: 'wmsoak/ExportWmsGoodsSummary',
    method: 'get',
    params: data
  })
}
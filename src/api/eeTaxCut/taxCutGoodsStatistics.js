// 降税商品数据报表

import request from '@/utils/request'

// list
export function GetStatisticList(data) {
  return request({
    url: 'EETaxCut/GetStatisticList',
    method: 'get',
    params: data
  })
}

// 导出
export function ExportStatisticList(data) {
  return request({
    url: 'EETaxCut/ExportStatisticList',
    method: 'get',
    params: data
  })
}
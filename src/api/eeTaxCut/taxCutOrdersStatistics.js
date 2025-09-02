// 降税订单统计

import request from '@/utils/request'

// list
export function GetOrderList(data) {
  return request({
    url: 'EETaxCut/GetOrderList',
    method: 'get',
    params: data
  })
}

// 详情
export function GetOrderDetails(data) {
  return request({
    url: 'EETaxCut/GetOrderDetails',
    method: 'get',
    params: data
  })
}

// 获取渠道列表 GET /api/EETaxCut/GetBusinessChannelList
export function GetBusinessChannelList(data) {
  return request({
    url: 'EETaxCut/GetBusinessChannelList',
    method: 'get',
    params: data
  })
}
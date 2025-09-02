import request from '@/utils/request'

// 入库单改变状态
export function BatchHandlerStatus(data) {
  return request({
    url: 'erp/FlowAuto/BatchHandlerStockinStatus',
    method: 'post',
    data: data
  })
}

// 入库单改变状态
export function BatchHandlerStockoutStatus(data) {
  return request({
    url: 'erp/FlowAuto/BatchHandlerStockoutStatus',
    method: 'post',
    data: data
  })
}

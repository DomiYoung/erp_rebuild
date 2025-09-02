import request from '@/utils/request'

// 原始订单查询列表
export function GetSalesOutbound(data) {
    return request({
        url: 'OakMarket/GetSalesOutbound',
        method: 'get',
        params: data
    })
}

// 出库单详情数据显示
export function GetOutboundOrder(data) {
    return request({
        url: 'OakMarket/GetOutboundOrder',
        method: 'get',
        params: data
    })
}

// 出库货位明细数据显示
export function GetCargolocation(data) {
    return request({
        url: 'OakMarket/GetCargolocation',
        method: 'get',
        params: data
    })
}
// 库存明细显示
export function GetStock(data) {
    return request({
        url: 'OakMarket/GetStock',
        method: 'get',
        params: data
    })
}
// 序列号详情显示
export function GetSerialNumber(data) {
    return request({
        url: 'OakMarket/GetSerialNumber',
        method: 'get',
        params: data
    })
}
// 订单详情显示
export function GetOrder(data) {
    return request({
        url: 'OakMarket/GetOrder',
        method: 'get',
        params: data
    })
}

// 多物流单号
export function GetOddNumbers(data) {
    return request({
        url: 'OakMarket/GetOddNumbers',
        method: 'get',
        params: data
    })
}

// 便签显示
export function GetNote(data) {
    return request({
        url: 'OakMarket/GetNote',
        method: 'get',
        params: data
    })
}

// 确认发货
export function Deliversales(data) {
    return request({
        url: 'OakMarket/Deliversales',
        method: 'post',
        data: data
    })
}

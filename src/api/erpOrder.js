import request from '@/utils/request'

// 原始订单查询列表
export function GetSrcTradeOrderList(data) {
    return request({
        url: 'OakSrcTradeOrder/GetSrcTradeOrderList',
        method: 'get',
        params: data
    })
}

// 获取订单管理列表
export function GetGoodsListByTid(data) {
    return request({
        url: 'OakOrderManage/GetGoodsListByTid',
        method: 'get',
        params: data
    })
}

// 订单管理下面的tab
export function GetStockOutListByTid(data) {
    return request({
        url: 'OakOrderManage/GetStockOutListByTid',
        method: 'get',
        params: data
    })
}
// 原始订单下面tab货品列表
export function GetGoodsListByTradeTid(data) {
    return request({
        url: 'OakSrcTradeOrder/GetGoodsListByTid',
        method: 'get',
        params: data
    })
}
// 原始订单下面tab处理单
export function GetTradeListByTradeTid(data) {
    return request({
        url: 'OakSrcTradeOrder/GetTradeListByTid',
        method: 'get',
        params: data
    })
}
// 原始订单下面tab优惠明细
export function GetDiscountListByTradeTid(data) {
    return request({
        url: 'OakSrcTradeOrder/GetDiscountListByTid',
        method: 'get',
        params: data
    })
}
// 原始订单右键递交按钮
export function SubmitSrcTradeOrder(data) {
    return request({
        url: 'OakSrcTradeOrder/SubmitSrcTradeOrder',
        method: 'post',
        data: data
    })
}
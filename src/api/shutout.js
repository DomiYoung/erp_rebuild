// 退港

import request from '@/utils/request'
// 获取退港列表
export function TGAllocateList(data) {
    return request({
        url: 'TuiGangOrder/TGAllocateList',
        method: 'get',
        params: data
    })
}
// 获取商品信息
export function RequestGoodsInfo(data) {
    return request({
        url: 'TuiGangOrder/RequestGoodsInfo',
        method: 'get',
        params: data
    })
}
// 获取退港申请明细列表
export function GetTGAllocateDetail(data) {
    return request({
        url: 'TuiGangOrder/GetTGAllocateDetail',
        method: 'get',
        params: data
    })
}
// 保存退港申请
export function SaveAllocateApply(data) {
    return request({
        url: 'TuiGangOrder/SaveAllocateApply',
        method: 'post',
        data: data
    })
}
// 调拨
export function TuiGangAllocate(data) {
    return request({
        url: 'TuiGangOrder/TuiGangAllocate',
        method: 'post',
        data: data
    })
}
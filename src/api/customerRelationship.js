//CRM管理

import request from '@/utils/request'
// 上传
export function ImportLiveTradeGiftList(data) {
    return request({
        url: 'TradeSpecialLabel/ImportLiveTradeGiftList',
        method: 'post',
        data: data
    })
}
// 获取列表
export function GetLiveTradeGiftList(data) {
    return request({
        url: 'TradeSpecialLabel/GetLiveTradeGiftList',
        method: 'get',
        params: data
    })
}

// 批量打标
export function SetLiveTradeLabel(data) {
    return request({
        url: 'TradeSpecialLabel/SetLiveTradeLabel',
        method: 'post',
        data: data
    })
}
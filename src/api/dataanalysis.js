//数据统计

import request from '@/utils/request'
// 获取单品销售汇总
export function IndividualSalesSummary(data) {
    return request({
        url: 'Statistic/IndividualSalesSummary',
        method: 'get',
        params:data
    })
}
// 导出
export function ExportList(data) {
    return request({
        url: 'Statistic/ExportList',
        method: 'post',
        data:data
    })
}
// 获取下拉列表
export function GetQueryConfigList(data) {
    return request({
        url: 'DashBoard/GetQueryConfigList',
        method: 'get',
        params:data
    })
}

// 获取图表数据
export function GetDataQuery(data) {
    return request({
        url: 'DashBoard/GetDataQuery',
        method: 'get',
        params:data
    })
}

// 获取品牌列表
export function GetBrand(data) {
    return request({
        url: 'Statistic/GetBrand',
        method: 'get',
        params:data
    })
}
// 复购人
export function GetRepurchaseCustomerList(data) {
    return request({
        url: 'Repurchase/GetRepurchaseCustomerList',
        method: 'get',
        params:data
    })
}
// 复购产品
export function GetRepurchaseGoodsList(data) {
    return request({
        url: 'Repurchase/GetRepurchaseGoodsList',
        method: 'get',
        params:data
    })
}

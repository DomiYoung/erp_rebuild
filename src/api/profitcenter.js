// 利润中心
import request from '@/utils/request'


// 获取利润中心列表
export function GetProfitCenterListByCondition(data) {
    return request({
        url: 'ProfitCenter/GetProfitCenterListByCondition',
        method: 'get',
        params: data
    })
}
// 获取利润中心详情
export function GetProfitDetailListByCondition(data) {
    return request({
        url: 'ProfitCenter/GetProfitDetailListByCondition',
        method: 'get',
        params: data
    })
}
// 下拉列表
export function GetCShopDropDwonList(data) {
    return request({
        url: 'ProfitCenter/GetCShopDropDwonList',
        method: 'get',
        params: data
    })
}
// 导出
export function ExportCShopDataByMonth(data) {
    return request({
        url: 'ProfitCenter/ExportCShopDataByMonth',
        method: 'post',
        data: data
    })
}
// 导出
export function ExportCShopSumDataByCondition(data) {
    return request({
        url: 'ProfitCenter/ExportCShopSumDataByCondition',
        method: 'post',
        data: data
    })
}

// 调整总代/非总代金额
export function AdjustGAAmount(data) {
    return request({
        url: 'ProfitCenter/AdjustGAAmount',
        method: 'post',
        data: data
    })
}
// 上传
export function ImportKOLServiceFee(data) {
    return request({
        url: 'KOLHandle/ImportKOLServiceFee',
        method: 'post',
        data: data
    })
}
// 调整小项金额
export function SingleSaveShopExpenses(data) {
    return request({
        url: 'KOLHandle/SingleSaveShopExpenses',
        method: 'post',
        data: data
    })
}

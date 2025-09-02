/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-11 17:26:11
 * @LastEditors: etong
 * @LastEditTime: 2020-12-14 11:12:41
 */
import request from '@/utils/request'

// 获取渠道
const GetBcstBrandChannelSalesTargetPlanDetailList = function (data) {
    return request({
        url: 'BcstTargetOutput/GetBcstBrandChannelSalesTargetPlanDetailList',
        method: 'post',
        data: data
    })
}
// 获取红人
const GetBcstCelebritySalesTargetPlanDetailList = function (data) {
    return request({
        url: 'BcstTargetOutput/GetBcstCelebritySalesTargetPlanDetailList',
        method: 'post',
        data: data
    })
}

// 导出
const ExportBcstBrandChannelPlanSalesTarget = function (data) {
    return request({
        url: 'BcstTargetOutput/ExportBcstBrandChannelPlanSalesTarget',
        method: 'post',
        data: data
    })
}
// 红人导出

const ExportBcstCelebrityPlanSalesTarget = function (data) {
    return request({
        url: 'BcstTargetOutput/ExportBcstCelebrityPlanSalesTarget',
        method: 'post',
        data: data
    })
}

export default {
    GetBcstBrandChannelSalesTargetPlanDetailList, GetBcstCelebritySalesTargetPlanDetailList, ExportBcstBrandChannelPlanSalesTarget, ExportBcstCelebrityPlanSalesTarget
}
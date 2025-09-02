/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-11 17:26:11
 * @LastEditors: etong
 * @LastEditTime: 2020-12-23 11:24:54
 */
/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-01 09:59:32
 * @LastEditors: etong
 * @LastEditTime: 2020-12-10 15:57:11
 */
import request from '@/utils/request';

// 获取渠道
const  GetBcstChannelSalesStatistic = function(data) {
    return request({
        url: 'BcstSalesStatistic/GetBcstChannelSalesStatistic',
        method: 'get',
        params: data
    })
}

// 统计维度
const  GetRealChanneForTargetOrActualList = function(data) {
    return request({
        url: 'BcstSalesStatistic/GetRealChanneForTargetOrActualList',
        method: 'get',
        params: data
    })
}

// 导出
const  BcstChannelSalesStatisticExport = function(data) {
    return request({
        url: 'BcstSalesStatistic/BcstChannelSalesStatisticExport',
        method: 'get',
        params: data
    })
}

// 小组统计
const  BcstGroupSalesUnitSalesStatisticExport = function(data) {
    return request({
        url: 'BcstSalesStatistic/BcstGroupSalesUnitSalesStatisticExport',
        method: 'get',
        params: data
    })
}

// 详情统计
const  BcstSalesUnitSalesStatisticDetailExport = function(data) {
    return request({
        url: 'BcstSalesStatistic/BcstSalesUnitSalesStatisticDetailExport',
        method: 'get',
        params: data
    })
}

export default {
    GetBcstChannelSalesStatistic,
    GetRealChanneForTargetOrActualList,
    BcstChannelSalesStatisticExport,
    BcstSalesUnitSalesStatisticDetailExport,
    BcstGroupSalesUnitSalesStatisticExport
}
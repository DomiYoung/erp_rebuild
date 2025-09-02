/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-11 17:26:11
 * @LastEditors: etong
 * @LastEditTime: 2020-12-22 20:02:16
 */
/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-01 09:59:32
 * @LastEditors: etong
 * @LastEditTime: 2020-12-10 15:57:11
 */
import request from '@/utils/request'

// 小组达成统计
const  GetBcstGroupSalesStatistic = function(data) {
    return request({
        url: 'BcstSalesStatistic/GetBcstGroupSalesStatistic',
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

// 获取小组
const  GetGroupList = function(data) {
    return request({
        url: 'BcstSalesStatistic/GetGroupList',
        method: 'get',
        params: data
    })
}

// 导出
const  BcstGroupSalesUnitSalesStatisticExport = function(data) {
    return request({
        url: 'BcstSalesStatistic/BcstGroupSalesUnitSalesStatisticExport',
        method: 'get',
        params: data
    })
}

// 组达成统计
const  BcstGroupSalesStatisticExport = function(data) {
    return request({
        url: 'BcstSalesStatistic/BcstGroupSalesStatisticExport',
        method: 'get',
        params: data
    })
}

// 店铺人员达成统计
const  GetBcstSalesUnitSalesStatistic = function(data) {
    return request({
        url: 'BcstSalesStatistic/GetBcstSalesUnitSalesStatistic',
        method: 'get',
        params: data
    })
}

export default {
    GetBcstGroupSalesStatistic,
    GetRealChanneForTargetOrActualList,
    BcstGroupSalesUnitSalesStatisticExport,
    GetGroupList,
    GetBcstSalesUnitSalesStatistic
}
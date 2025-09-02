/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-11-17 09:48:54
 * @LastEditors: etong
 * @LastEditTime: 2020-11-17 16:15:30
 */
import request from '@/utils/request'

// 查询
const  GetPushWdtLogList = function(data) {
    return request({
        url: 'wmsoak/GetPushWdtLogList',
        method: 'get',
        params: data
    })
}

// 查询
const  GetPushWdtLogDetail = function(data) {
    return request({
        url: 'wmsoak/GetPushWdtLogDetail',
        method: 'get',
        params: data
    })
}

export default {
    GetPushWdtLogList,
    GetPushWdtLogDetail
}

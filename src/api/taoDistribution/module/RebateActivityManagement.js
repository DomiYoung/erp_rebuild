/*
 * @Descripttion: 自定义客商分组
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 11:11:09
 * @LastEditors: etong
 * @LastEditTime: 2020-10-09 09:36:51
 */
import request from '@/utils/request'

// 淘分销活动列表查询
export const GetTfxActivityList = function(data) {
    return request({
        url: 'ReturnCommissionActivity/GetTfxActivityList',
        method: 'get',
        params: data
    })
};

// 淘分销活动详情
export const GetTfxActivityDetails = function(data) {
    return request({
        url: 'ReturnCommissionActivity/GetTfxActivityDetails',
        method: 'get',
        params: data
    })
};



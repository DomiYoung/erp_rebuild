/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-08-26 21:20:57
 * @LastEditors: etong
 * @LastEditTime: 2020-08-26 21:22:41
 */
// 品牌管理

import request from '@/utils/request'

// 获取分销月度销售排行榜
export function GetSalesRankList(data) {
    return request({
        url: 'Distribution/GetSalesRankList',
        method: 'get',
        params: data
    })
}


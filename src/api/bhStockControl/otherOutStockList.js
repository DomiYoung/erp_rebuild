/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-06 16:27:30
 */
import request from '@/utils/request'

// 查询
const  GetOtherStockOutList = function(data) {
    return request({
        url: 'wmsoak/GetOtherStockOutList',
        method: 'get',
        params: data
    })
}
export default {
    GetOtherStockOutList 
}
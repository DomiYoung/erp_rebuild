/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-09 11:52:08
 */
import request from '@/utils/request'

// 查询
const GetOtherStockOutLendList  = function(data) {
    return request({
        url: 'wmsoak/GetOtherStockOutLendList',
        method: 'get',
        params: data
    })
}
export default {
    GetOtherStockOutLendList  
}
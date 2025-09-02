/*
 * @Descripttion: 自定义客商分组
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 11:11:09
 * @LastEditors: etong
 * @LastEditTime: 2020-10-13 17:02:55
 */
import request from '@/utils/request'

export function GetRebateBillList(data) {
    return request({
        url: 'ReturnCommissionActivity/GetRebateBillList',
        method: 'get',
        params: data
    })
}

export function GetRebateBillDetailsList(data) {
    return request({
        url: 'ReturnCommissionActivity/GetRebateBillDetailsList',
        method: 'get',
        params: data
    })
}

// 提交
export function submitRebateBill(data) {
    return request({
        url: 'ReturnCommissionActivity/submitRebateBill',
        method: 'post',
        data: data
    })
}

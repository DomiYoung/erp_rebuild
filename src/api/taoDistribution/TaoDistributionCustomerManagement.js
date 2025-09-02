/*
 * @Descripttion: 淘分销客户
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 11:11:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-10 16:58:34
 */
import request from '@/utils/request'

export function GetCustomerInfoList(data) {
    return request({
        url: 'ReturnCommissionActivity/GetCustomerInfoList',
        method: 'get',
        params: data
    })
}

export function GetAccountHistory(data) {
    return request({
        url: 'ReturnCommissionActivity/GetAccountHistory',
        method: 'get',
        params: data
    })
}

// 新增修改
export function SetCustomerInfo(data) {
    return request({
        url: 'ReturnCommissionActivity/SetCustomerInfo',
        method: 'post',
        data: data
    })
}

// 删除
export function DaletedCustomerInfo(data) {
    return request({
        url: 'ReturnCommissionActivity/DaletedCustomerInfo',
        method: 'post',
        data: data
    })
}

// 提交审核
export function SubmitCustomerInfo(data) {
    return request({
        url: 'ReturnCommissionActivity/SubmitCustomerInfo',
        method: 'post',
        data: data
    })
}

// 新增结算账户
export function AddBase(data) {
    return request({
        url: 'ReturnCommissionActivity/AddBase',
        method: 'post',
        data: data
    })
}

// 审核通过
export function ReviewCustomerInfo(data) {
    return request({
        url: 'ReturnCommissionActivity/ReviewCustomerInfo',
        method: 'post',
        data: data
    })
}

// 审核驳回
export function RefuseCustomerInfo(data) {
    return request({
        url: 'ReturnCommissionActivity/RefuseCustomerInfo',
        method: 'post',
        data: data
    })
}

// 查看详情
export function GetCustomerInfoDetails(data) {
    return request({
        url: 'ReturnCommissionActivity/GetCustomerInfoDetails',
        method: 'get',
        params: data
    })
}

// 导入
export function ImportCustomerInfo(data) {
    return request({
        url: 'ReturnCommissionActivity/ImportCustomerInfo',
        method: 'post',
        data: data
    })
}

// 查看bpm轨迹
export function GetCustomerBPMSchedule(data) {
    return request({
        url: 'ReturnCommissionActivity/GetCustomerBPMSchedule',
        method: 'get',
        params: data
    })
}

// 获取客户主体对应的店铺
export function GetSellerShop(data) {
    return request({
        url: 'ReturnCommissionActivity/GetSellerShop',
        method: 'get',
        params: data
    })
}

// export default TaoDistributionCustomerManagement;

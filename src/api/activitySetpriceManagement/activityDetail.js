/*
 * @Author: etong
 * @Date: 2021-02-25 15:30:06
 * @LastEditTime: 2021-03-19 19:57:56
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \oak\src\api\activitySetpriceManagement\activityDetail.js
 * @Think first, Program later
 */

import request from '@/utils/request'

// 创建保存
const  SavePromotion = function(data) {
    return request({
        url: 'PromotionApply/SavePromotion',
        method: 'post',
        data: data
    })
}

// 获取商品列表
const  GetProductList = function(data) {
    return request({
        url: 'PromotionApply/GetProductList',
        method: 'post',
        data: data
    })
}

// 查询详情
const  GetPromotionDetail = function(data) {
    return request({
        url: 'PromotionApply/GetPromotionDetail',
        method: 'get',
        params: data
    })
}

// 提交审核
const  SubmitPromotion = function(data) {
    return request({
        url: 'PromotionApply/SubmitPromotion',
        method: 'post',
        data: data
    })
}

// 结束
const  ClosePromotion = function(data) {
    return request({
        url: 'PromotionApply/ClosePromotion',
        method: 'post',
        data: data
    })
}

// 删除
const  DeletePromotion = function(data) {
    return request({
        url: 'PromotionApply/DeletePromotion',
        method: 'post',
        data: data
    })
}

// 通过审批
const  ApprovalPromotion = function(data) {
    return request({
        url: 'PromotionApply/ApprovalPromotion',
        method: 'post',
        data: data
    })
}

// 驳回审批
const  RejectPromotion = function(data) {
    return request({
        url: 'PromotionApply/RejectPromotion',
        method: 'post',
        data: data
    })
}

// 获取主商品活动商品
const  GetMainProductList = function(data) {
    return request({
        url: 'PromotionApply/GetMainProductList',
        method: 'post',
        data: data
    })
}

// 获取主商品套装活动商品
const  GetSuiteProductList = function(data) {
    return request({
        url: 'PromotionApply/GetSuiteProductList',
        method: 'get',
        params: data
    })
}

// 获取赠品活动商品
const  GetGiftProductList = function(data) {
    return request({
        url: 'PromotionApply/GetGiftProductList',
        method: 'get',
        params: data
    })
}

// 获取赠品套装活动商品
const  GetGiftSuiteProductList = function(data) {
    return request({
        url: 'PromotionApply/GetGiftSuiteProductList',
        method: 'get',
        params: data
    })
}

// 获取审批流轨迹
const  GetFlowTrackList = function(data) {
    return request({
        url: 'PromotionApply/GetFlowTrackList',
        method: 'get',
        params: data
    })
}



export default {
    SavePromotion,
    GetProductList,
    GetPromotionDetail,
    ClosePromotion,
    SubmitPromotion,
    DeletePromotion,
    GetMainProductList,
    GetSuiteProductList,
    GetGiftProductList,
    GetGiftSuiteProductList,
    ApprovalPromotion,
    RejectPromotion,
    GetFlowTrackList
}
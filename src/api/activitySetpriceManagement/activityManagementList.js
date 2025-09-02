/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: your name
 * @LastEditTime: 2021-03-19 20:00:16
 */
import request from '@/utils/request'

// 查询列表
const  GetPromotionList = function(data) {
    return request({
        url: 'PromotionApply/GetPromotionList',
        method: 'get',
        params: data
    })
}

// 查询主商品活动商品列表
const  GetMainProductList = function(data) {
    return request({
        url: 'PromotionApply/GetMainProductList',
        method: 'post',
        data: data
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

// 退出活动
const  QuitPromotion = function(data) {
    return request({
        url: 'PromotionApply/QuitPromotion',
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

// 撤销审核
const  ReCall = function(data) {
    return request({
        url: 'PromotionApply/ReCall',
        method: 'post',
        data: data
    })
}

export default {
    GetPromotionList,
    GetMainProductList,
    SubmitPromotion,
    DeletePromotion,
    ClosePromotion,
    QuitPromotion,
    GetSuiteProductList,
    GetGiftProductList,
    GetGiftSuiteProductList,
    ApprovalPromotion,
    RejectPromotion,
    ReCall
}
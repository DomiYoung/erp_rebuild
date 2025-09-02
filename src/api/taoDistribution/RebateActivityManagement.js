/*
 * @Descripttion: 自定义客商分组
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 11:11:09
 * @LastEditors: etong
 * @LastEditTime: 2020-11-03 13:38:00
 */
import request from '@/utils/request'

// 淘分销活动列表查询
export function GetTfxActivityList(data) {
    return request({
        url: 'ReturnCommissionActivity/GetTfxActivityList',
        method: 'get',
        params: data
    })
};

// 参与活动商品 列表查询
export function GetCanJoinTfxActivityGoodsList(data) {
    return request({
        url: 'ReturnCommissionActivity/GetCanJoinTfxActivityGoodsList',
        method: 'get',
        params: data
    })
};

// 查询客户
export function GetClientList(data) {
    return request({
        url: 'ReturnCommissionActivity/GetClientList',
        method: 'get',
        params: data
    })
};

// 新增修改
export function CreateOrEditTfxActivity(data) {
    return request({
        url: 'ReturnCommissionActivity/CreateOrEditTfxActivity',
        method: 'post',
        data: data
    })
};

// 获取品牌
export function GetBrandDropDownList(data) {
    return request({
        url: 'ReturnCommissionActivity/GetBrandDropDownList',
        method: 'get',
        params: data
    })
};

// 商品已参加活动
export function GetTfxActivityByGoodsNo(data) {
    return request({
        url: 'ReturnCommissionActivity/GetTfxActivityByGoodsNo',
        method: 'get',
        params: data
    })
};

// 参加活动
export function GoodsJoinActive(data) {
    return request({
        url: 'ReturnCommissionActivity/GoodsJoinActive',
        method: 'post',
        data: data
    })
};

// 退出活动
export function GoodsQuitActive(data) {
    return request({
        url: 'ReturnCommissionActivity/GoodsQuitActive',
        method: 'post',
        data: data
    })
};

// 提交
export function SubmitTfxActivity(data) {
    return request({
        url: 'ReturnCommissionActivity/SubmitTfxActivity',
        method: 'post',
        data: data
    })
};

// 撤销
export function RevokeTfxActivity(data) {
    return request({
        url: 'ReturnCommissionActivity/RevokeTfxActivity',
        method: 'post',
        data: data
    })
};

// 删除
export function DeleteTfxActivity(data) {
    return request({
        url: 'ReturnCommissionActivity/DeleteTfxActivity',
        method: 'post',
        data: data
    })
};

// 复制
export function CopyTfxActivity(data) {
    return request({
        url: 'ReturnCommissionActivity/CopyTfxActivity',
        method: 'post',
        data: data
    })
};

// 活动对象
export function GetActivityDetail(data) {
    return request({
      url: 'SalesActivity/GetActivityDetail',
      method: 'get',
      params: data
    })
}

// 淘分销活动详情
export const GetTfxActivityDetails = function(data) {
    return request({
        url: 'ReturnCommissionActivity/GetTfxActivityDetails',
        method: 'get',
        params: data
    })
};

// 淘分销活动详情商品详情
export const GetAlreadyJoinActiveGoodsList = function(data) {
    return request({
        url: 'ReturnCommissionActivity/GetAlreadyJoinActiveGoodsList',
        method: 'get',
        params: data
    })
};

// 淘分销活动详情客户详情
export const GetActivityObject = function(data) {
    return request({
        url: 'ReturnCommissionActivity/GetActivityObject',
        method: 'get',
        params: data
    })
};

// 淘分销活动审核通过
export const ApprovalTfxActivity = function(data) {
    return request({
        url: 'ReturnCommissionActivity/ApprovalTfxActivity',
        method: 'post',
        data: data
    })
};

// 活动作废
export const InvalidTfxActivity = function(data) {
    return request({
        url: 'ReturnCommissionActivity/InvalidTfxActivity',
        method: 'post',
        data: data
    })
};

// 提前截止
export const EarlyEndTfxActivity = function(data) {
    return request({
        url: 'ReturnCommissionActivity/EarlyEndTfxActivity',
        method: 'post',
        data: data
    })
};

// 淘分销活动商品导入
export const ImportActivityGoods = function(data) {
    return request({
        url: 'ReturnCommissionActivity/ImportActivityGoods',
        method: 'post',
        data: data
    })
};

// 查看bpm轨迹
export function GetActivityBPMSchedule(data) {
    return request({
        url: 'ReturnCommissionActivity/GetActivityBPMSchedule',
        method: 'get',
        params: data
    })
}

// 获取人员权限
export function GenCompetence(data) {
    return request({
        url: 'ReturnCommissionActivity/GenCompetence',
        method: 'get',
        params: data
    })
}
// 淘分销活动审核驳回
// export const ApprovalTfxActivity = function(data) {
//     return request({
//         url: 'ReturnCommissionActivity/ApprovalTfxActivity',
//         method: 'post',
//         data: data
//     })
// };
// export default TaoDistributionCustomerManagement;

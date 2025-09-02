/*
 * @Descripttion: 自定义客商分组
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 11:11:09
 * @LastEditors: etong
 * @LastEditTime: 2020-10-21 18:42:59
 */
import request from '@/utils/request'

const customBuinessGroup = {
    GetTfxCustomerGroupList(data) {
        return request({
            url: 'ReturnCommissionActivity/GetTfxCustomerGroupList',
            method: 'get',
            params: data
        })
    },
    // 新增修改
    UpdateTfxCustomerGroupById(data) {
        return request({
            url: 'ReturnCommissionActivity/UpdateTfxCustomerGroupById',
            method: 'post',
            data: data
        })
    },
    // 删除
    DeleteTfxCustomerGroupById(data) {
        return request({
            url: 'ReturnCommissionActivity/DeleteTfxCustomerGroupById',
            method: 'post',
            data: data
        })
    }
};

export function GetTfxCustomerGroupList(data) {
    return request({
        url: 'ReturnCommissionActivity/GetTfxCustomerGroupList',
        method: 'get',
        params: data
    })
}
// 新增修改
export function UpdateTfxCustomerGroupById(data) {
    return request({
        url: 'ReturnCommissionActivity/UpdateTfxCustomerGroupById',
        method: 'post',
        data: data
    })
}
// 删除
export function DeleteTfxCustomerGroupById(data) {
    return request({
        url: 'ReturnCommissionActivity/DeleteTfxCustomerGroupById',
        method: 'post',
        data: data
    })
}
// export default customBuinessGroup;

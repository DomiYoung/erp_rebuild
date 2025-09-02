/*
 * @Author: etong
 * @Date: 2021-04-08 13:51:40
 * @LastEditTime: 2021-04-14 15:16:49
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \oak\src\api\ypOrder\hrppList.js
 * Think first, Program later
 */
import request from '@/utils/request'
/**
 * @description: 查询红人品牌配置列表数据
 * @param {*} data
 * @return {*}
 */
 const  GetHrBrandShopMppingList = function(data) {
    return request({
        url: 'HrBrandShopMpping/GetHrBrandShopMppingList',
        method: 'get',
        params: data
    })
}

/**
 * @description: 导出红人品牌配置列表数据
 * @param {*} data
 * @return {*}
 */
 const  ExportHrBrandShopMppingList = function(data) {
    return request({
        url: 'HrBrandShopMpping/ExportHrBrandShopMppingList',
        method: 'get',
        params: data
    })
}

/**
 * @description: 保存
 * @param {*} data
 * @return {*}
 */
 const  SaveHrBrandShopMpping = function(data) {
    return request({
        url: 'HrBrandShopMpping/SaveHrBrandShopMpping',
        method: 'post',
        data: data
    })
}

/**
 * @description: 保存
 * @param {*} data
 * @return {*}
 */
 const  DeleteHrBrandShopMpping = function(data) {
    return request({
        url: 'HrBrandShopMpping/DeleteHrBrandShopMpping',
        method: 'post',
        data: data
    })
}

export default {
    GetHrBrandShopMppingList,
    SaveHrBrandShopMpping,
    ExportHrBrandShopMppingList,
    DeleteHrBrandShopMpping,
}
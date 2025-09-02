/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-09-21 14:58:53
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-09-21 16:12:41
 * @FilePath: \oak\src\api\NcShopScopeConfig\NcShopScopeConfigTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 保存
export function SaveShopScopeConfig(data) {
  return request({
    url: 'nc/NCShopScopeConfig/SaveShopScopeConfig',
    method: 'post',
    data
  })
}

// 店铺品牌
export function GetShopBrandBase(data) {
  return request({
    url: 'nc/NCShopScopeConfig/GetShopBrandBase',
    method: 'get',
    params: data
  })
}

// 店铺平台
export function GetPlatfromBase(data) {
  return request({
    url: 'nc/NCShopScopeConfig/GetPlatfromBase',
    method: 'get',
    params: data
  })
}

// 店铺NC
export function GetDistinctNCShopName(data) {
  return request({
    url: 'ApiCommon/GetDistinctNCShopName',
    method: 'get',
    params: data
  })
}


/*
 * @Author: etong
 * @Date: 2022-11-07 19:07:36
 * @LastEditTime: 2022-11-08 11:05:30
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\systemApi\orderChangeWarehouseMark.js
 * Think first, Program later
 */

import request from '@/utils/request'

export function Analysis(data) {
  return request({
    url: 'TradeTransferWarehousePrintLabel/Analysis',
    method: 'post',
    data
  })
}

export function GetPageList(data) {
  return request({
    url: 'erp/Query/GetPageList',
    method: 'post',
    data
  })
}

export function QueryGoodsSummary(data) {
  return request({
    url: 'TradeTransferWarehousePrintLabel/QueryGoodsSummary',
    method: 'get',
    params: data
  })
}

export function PrintLabel(data) {
  return request({
    url: 'TradeTransferWarehousePrintLabel/PrintLabel',
    method: 'post',
    data
  })
}
// 客户端系统停用
export function UpdateStatus(data) {
  return request({
    url: 'sso/UserSystemPermissionsMapping/UpdateStatus',
    method: 'post',
    data
  })
}
// 刷新客户端密钥
export function GenerateSercetKey(data) {
  return request({
    url: 'sso/IdsClient/GenerateSercetKey',
    method: 'post',
    data
  })
}

// 权限范围远程搜索
export function GetSpecifyApiScopes(data) {
  return request({
    url: 'sso/IdsApiScope/GetSpecifyApiScopes',
    method: 'get',
    params: data
  })
}
// 客户端详情
export function GetClientDetail(data) {
  return request({
    url: 'sso/IdsClient/GetClientDetail',
    method: 'get',
    params: data
  })
}
// 新增或者更新客户端
export function AddOrUpdateClient(data) {
  return request({
    url: 'sso/IdsClient/AddOrUpdate',
    method: 'post',
    data
  })
}

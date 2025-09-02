/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-10-30 11:35:04
 */
import request from '@/utils/request'

// 查询
export function GetStockInDetailsList(data) {
    return request({
      url: 'wmsoak/GetStockInDetailsList',
      method: 'get',
      params: data
    })
}

// 待推送列表
export function GetPushEntryList(data) {
  return request({
    url: 'wmsoak/GetPushEntryList',
    method: 'get',
    params: data
  })
}

export function ConfirmPushEntry(data) {
  return request({
    url: 'wmsoak/ConfirmPushEntry',
    method: 'post',
    data: data
  })
}


/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-10-23 11:24:50
 */
import request from '@/utils/request'

// 查询
export function GetAsnList(data) {
    return request({
      url: 'wmsoak/GetAsnList',
      method: 'get',
      params: data
    })
}

// 导入
export function SycnGoodsHandly(data) {
  return request({
    url: 'wmsoak/SycnGoodsHandly',
    method: 'post',
    data: data
  })
}
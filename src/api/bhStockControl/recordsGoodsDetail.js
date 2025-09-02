/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-10-26 10:10:29
 */
import request from '@/utils/request'

// 查询详情
export function GetGoodById(data) {
    return request({
      url: 'wmsoak/GetGoodById',
      method: 'get',
      params: data
    })
}

// 同步数据
export function SycnGoodsUpdate(data) {
  return request({
    url: 'wmsoak/SycnGoodsUpdate',
    method: 'post',
    data: data
  })
}

// 获取国家
export function GetCountryList(data) {
  return request({
    url: 'wmsoak/GetCountryList',
    method: 'get',
    params: data
  })
}

// 单位
export function GetUomList(data) {
  return request({
    url: 'wmsoak/GetUomList',
    method: 'get',
    params: data
  })
}

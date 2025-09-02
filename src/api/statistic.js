/*
 * @Author: etong
 * @Date: 2022-10-10 14:01:48
 * @LastEditTime: 2022-10-11 13:42:47
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\statistic.js
 * Think first, Program later
 */
// 图表

import request from '@/utils/request'
// 获取图表
export function GetTimeLineDataList(data) {
  return request({
    url: 'Statistic/GetTimeLineDataList',
    method: 'get',
    params: data
  })
}

// 获取图表
export function GetTimeLineDataListByGoodsNo(data) {
  return request({
    url: 'erp/SalePredict/GetTimeLineDataListByGoodsNo',
    method: 'get',
    params: data
  })
}

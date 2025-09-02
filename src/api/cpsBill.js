/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-02-21 13:41:58
 * @LastEditors: WangQi
 * @LastEditTime: 2022-09-19 17:32:37
 */
import request from '@/utils/request'

// 店铺CPS订单汇总
// 获取店铺CPS订单汇总列表
export function GetShopCPSSummaryInfo(data) {
  return request({
    url: 'CelebPromote/GetShopCPSSummaryInfo',
    method: 'get',
    params: data
  })
}

// 导出店铺CPS订单汇总列表
export function ExportShopCPSSummaryInfo(data) {
  return request({
    url: 'CelebPromote/ExportShopCPSSummaryInfo',
    method: 'get',
    params: data
  })
}

// 获取店铺CPS订单订单列表
export function GetCPSOrderDetailnfo(data) {
  return request({
    url: 'CelebPromote/GetCPSOrderDetailnfo',
    method: 'get',
    params: data
  })
}

// 导出店铺CPS订单订单列表
export function ExportCPSOrderDetailInfo(data) {
  return request({
    url: 'CelebPromote/ExportCPSOrderDetailInfo',
    method: 'get',
    params: data
  })
}
// 根据平台获取店铺名称和主体
export function GetShopCompanyList(data) {
  return request({
    url: 'CelebPromote/GetShopCompanyList',
    method: 'get',
    params: data
  })
}

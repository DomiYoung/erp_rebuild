/*
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-07-17 21:18:15
 * @LastEditors: WangQi
 * @LastEditTime: 2022-03-31 16:45:15
 */
// 工具箱

import request from '@/utils/request'

// 获取物流资费查询
export function GetLogisticsFeesInputByCondition(data) {
  return request({
    url: 'LogisticsFees/GetLogisticsFeesInputByCondition',
    method: 'get',
    params: data
  })
}

// 获取订单信息
export function GetOrderDetailsByTradeNo(data) {
  return request({
    url: 'LogisticsFees/GetOrderDetailsByTradeNo',
    method: 'get',
    params: data
  })
}

// 获取本日和本月的订单发送情况
export function GetOrderDeliveryStatus(data) {
  return request({
    url: 'LogisticsFees/GetOrderDeliveryStatus',
    method: 'get',
    params: data
  })
}

// 报表中心页面接口
export function GetFinanceReportList(data) {
  return request({
    url: 'SearchViewChart/GetFinanceReportList',
    method: 'get',
    params: data
  })
}

// 账单模板配置禁/启用
export function ChangeStatus(data) {
  const { module = 'doc', params } = data
  return request({
    url: module + '/BillUploadRule/ChangeStatus',
    method: 'post',
    data: params
  })
}

// 重新统计
export function ReCalculate(data) {
  console.log(data)
  const { id } = data
  return request({
    url: `job/nc/AlipayBillArchive/ReCalculate/${id}`,
    method: 'post'
  })
}

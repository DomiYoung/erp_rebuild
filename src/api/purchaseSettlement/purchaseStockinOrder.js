/*
 * @Descripttion:  
 * @Author: etong
 * @Date: 2021-01-22 14:40:16
 * @LastEditors: WangQi
 * @LastEditTime: 2021-03-12 14:12:23
 */
import request from '@/utils/request'

// 查询采购入库列表
const GetPurchaseStockinOrderPageList = function(data) {
  return request({
    url: 'Purchase/GetPurchaseStockinOrderPageList',
    method: 'get',
    params: data
  })
} 

// 查询采购入库详情
const GetPurchaseStockinOrderById = function(data) {
  return request({
    url: 'Purchase/GetPurchaseStockinOrderById',
    method: 'get',
    params: data
  })
} 

// 查询采购入库明细列表
const GetPurchaseStockinOrderDetailList = function(data) {
  return request({
    url: 'Purchase/GetPurchaseStockinOrderDetailList',
    method: 'get',
    params: data
  })
} 
//导出入库明细列表数据
const ExportPurchaseStockinOrderDetailList = function(data) {
  return request({
    url: 'Purchase/ExportPurchaseStockinOrderDetailList',
    method: 'get',
    params: data
  })
} 
//导出入库单列表数据
const ExportPurchaseStockinOrderList = function(data) {
  return request({
    url: 'Purchase/ExportPurchaseStockinOrderList',
    method: 'get',
    params: data
  })
} 
//详情内获取最新数据
const GetNewPurchaseStockinOrder = function(data) {
  return request({
    url: 'Purchase/GetNewPurchaseStockinOrder',
    method: 'get',
    params: data
  })
} 
// 入库单手动同步
export function SyncWithStockinOrder(data) {
  return request({
    url: 'Purchase/SyncWithStockinOrder',
    method: 'get',
    params: data
  })
}
// 详情内获取最新数据

export default {
  GetPurchaseStockinOrderPageList,
  GetPurchaseStockinOrderById,
  GetPurchaseStockinOrderDetailList,
  ExportPurchaseStockinOrderList,
  ExportPurchaseStockinOrderDetailList,
  GetNewPurchaseStockinOrder
}
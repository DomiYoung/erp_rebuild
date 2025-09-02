/*
 * @Descripttion: 采购申请单
 * @Author: etong
 * @Date: 2022-02-19 11:06:43
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-11 16:47:24
 */
import request from '@/utils/request'

// 查询采购申请单详情
const GetPlannedOrderDetails = function (data) {
  return request({
    url: 'erp/PlannedOrder/GetPlannedOrderDetails',
    method: 'get',
    params: data
  })
}
// 申请单作废
const CanCellAtionDocument = function (data) {
  return request({
    url: 'erp/PlannedOrder/CanCellAtionDocument',
    method: 'post',
    data
  })
}
// 供应商货品初始化采购申请单
const GetSupplierGoodsPlannedOrder = function (data) {
  return request({
    url: 'erp/CgPlannedOrderInitialize/GetSupplierGoodsPlannedOrder',
    method: 'get',
    params: data
  })
}
// 供应商货品初始化采购申请单
const GetPlannedOrderInitialize = function (data) {
  return request({
    url: 'erp/CgPlannedOrderInitialize/GetPlannedOrderInitialize',
    method: 'post',
    data
  })
}
// 获取当前商品有效供货价
const QuerySupplyPrice = function (data) {
  return request({
    url: 'erp/SupplyPrice/QuerySupplyPrice',
    method: 'post',
    data: data
  })
}
// 生成配赠单
const GetGiftAllocationCgPlanOrderById = function (data) {
  return request({
    url: 'erp/PlannedOrder/GetGiftAllocationCgPlanOrderById',
    method: 'get',
    params: data
  })
}

// 批量导出
const DownloadPlannedOrderList = function (data) {
  return request({
    url: 'erp/PlannedOrder/DownloadPlannedOrderList',
    method: 'post',
    data: data
  })
}

// 批量推送
const BatchPush = function (data) {
  return request({
    url: 'erp/PlannedOrder/BatchPush',
    method: 'post',
    data: data
  })
}

export default {
  GetPlannedOrderDetails,
  CanCellAtionDocument,
  GetSupplierGoodsPlannedOrder,
  GetPlannedOrderInitialize,
  QuerySupplyPrice,
  GetGiftAllocationCgPlanOrderById,
  DownloadPlannedOrderList,
  BatchPush
}

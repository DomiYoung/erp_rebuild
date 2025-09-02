/*
 * @Descripttion: 调拨单管理
 * @Author: etong
 * @Date: 2021-12-23 16:27:17
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-29 16:36:02
 */
import request from '@/utils/request'

// 获取调拨单列表
const GetWdtStockTransferOrderList = function(data) {
  return request({
    url: 'erp/WdtStockTransferOrder/GetWdtStockTransferOrderList',
    method: 'get',
    params: data
  })
}
// 获取调拨单详情
const GetWdtStockTransferOrderDetailList = function(data) {
  return request({
    url: 'erp/WdtStockTransferOrder/GetWdtStockTransferOrderDetailList',
    method: 'get',
    params: data
  })
}
// 获取出库单详情
const GetWdtStockOutOrderDetailList = function(data) {
  return request({
    url: 'erp/WdtStockTransferOrder/GetWdtStockOutOrderDetailList',
    method: 'get',
    params: data
  })
}
// 获取入库单详情
const GetWdtStockInOrderDetailList = function(data) {
  return request({
    url: 'erp/WdtStockTransferOrder/GetWdtStockInOrderDetailList',
    method: 'get',
    params: data
  })
}
// 操作日志
const GetTransferOrderPeriodList = function(data) {
  return request({
    url: 'erp/WdtStockTransferOrder/GetTransferOrderPeriodList',
    method: 'get',
    params: data
  })
}
// 获取调拨单源仓库下拉
const GetWdtStockTransferFromWarehouse = function(data) {
  return request({
    url: '/erp/WdtStockTransferOrder/GetWdtStockTransferFromWarehouse',
    method: 'get',
    params: data
  })
}
// 获取调拨单目标仓库下拉
const GetWdtStockTransferToWarehouse = function(data) {
  return request({
    url: '/erp/WdtStockTransferOrder/GetWdtStockTransferToWarehouse',
    method: 'get',
    params: data
  })
}
// 一键调拨
const PushGoodsTransfer = function(data) {
  return request({
    url: '/erp/SaleReturnOrder/PushGoodsTransfer',
    method: 'get',
    params: data
  })
}

// 下载调拨明细
const DownloadWdtStockTransferInfo = function(data) {
  return request({
    url: '/erp/WdtStockTransferOrder/DownloadWdtStockTransferInfo',
    method: 'get',
    params: data
  })
}
export default {
  DownloadWdtStockTransferInfo,
  GetWdtStockTransferOrderList,
  GetWdtStockTransferOrderDetailList,
  GetWdtStockOutOrderDetailList,
  GetWdtStockInOrderDetailList,
  GetTransferOrderPeriodList,
  GetWdtStockTransferFromWarehouse,
  GetWdtStockTransferToWarehouse,
  PushGoodsTransfer
}

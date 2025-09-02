/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-01-19 16:21:55
 * @LastEditors: WangQi
 * @LastEditTime: 2023-10-17 15:15:38
 */
import request from '@/utils/request'

// 根据供应商No获取内部交易配置列表
const GetCGInternalTransaction = function (data) {
  return request({
    url: 'erp/PurchaseOrder/GetCGInternalTransaction',
    method: 'get',
    params: data
  })
}

// 查询采购单列表
const GetPurchaseOrderList = function (data) {
  return request({
    url: 'Purchase/GetPurchaseOrderList',
    method: 'get',
    params: data
  })
}
// 查询采购单明细
const GetPurchaseOrderDetail = function (data) {
  return request({
    url: 'Purchase/GetPurchaseOrderDetail',
    method: 'get',
    params: data
  })
}
// 查询待录采购单列表
const GetPendingPurchaseOrderList = function (data) {
  return request({
    url: 'Purchase/GetPendingPurchaseOrderList',
    method: 'get',
    params: data
  })
}
// 查询待录采购单详情
const GetPendingPurchaseOrder = function (data) {
  return request({
    url: 'Purchase/GetPendingPurchaseOrder',
    method: 'get',
    params: data
  })
}
// 保存采购单明细
const EditPurchaseOrder = function (data) {
  return request({
    url: 'Purchase/EditPurchaseOrder',
    method: 'post',
    data: data
  })
}
// 提交审批
const Commit = function (data) {
  return request({
    url: 'erp/PurchaseOrder/Commit',
    method: 'post',
    data: data
  })
}
// 保存待录采购单明细
const TypingPurchaseOrder = function (data) {
  return request({
    url: 'Purchase/TypingPurchaseOrder',
    method: 'post',
    data: data
  })
}
// 查询执行价格下拉列表
export function GetStrikePrice(data) {
  return request({
    url: 'Purchase/GetStrikePrice',
    method: 'get',
    params: data
  })
}
// 查询右上角跳转list
export function GetJumpInfo(data) {
  return request({
    url: 'Purchase/GetJumpInfo',
    method: 'get',
    params: data
  })
}
// 查询税率下拉列表
export function GetValueAddedTax(data) {
  return request({
    url: 'Purchase/GetValueAddedTax',
    method: 'get',
    params: data
  })
}
// 查询采购单右下角流水
export function GetPaymentFromRequestByNo(data) {
  return request({
    url: 'Purchase/GetPaymentFromRequestByNo',
    method: 'post',
    data: data
  })
}
// 查询采购明细列表
export function GetPurchaseDetailPageList(data) {
  return request({
    url: 'Purchase/GetPurchaseDetailPageList',
    method: 'get',
    params: data
  })
}
// 查询入库单明细列表
export function GetStockInDetails(data) {
  return request({
    url: 'erp/PurchaseOrder/GetStockInDetails',
    method: 'get',
    params: data
  })
}
// 查询出库单明细列表
export function GetStockOutDetails(data) {
  return request({
    url: 'erp/PurchaseOrder/GetStockOutDetails',
    method: 'get',
    params: data
  })
}
// 查询销售单明细列表
export function GetSalesOrderDetails(data) {
  return request({
    url: 'erp/PurchaseOrder/GetSalesOrderDetails',
    method: 'get',
    params: data
  })
}

// 导出采购明细数据
export function ExportPurchaseDetailPageList(data) {
  return request({
    url: 'Purchase/ExportPurchaseDetailPageList',
    method: 'get',
    params: data
  })
}
// 采购单手动同步
const PurchaseOrderQuery = function (data) {
  return request({
    url: 'Purchase/PurchaseOrderQuery',
    method: 'get',
    params: data
  })
}
// 采购单详情获取最新数据
const GetNewPurchaseOrderDetail = function (data) {
  return request({
    url: 'Purchase/GetNewPurchaseOrderDetail',
    method: 'get',
    params: data
  })
}
// 获取最近采购单币种付款类型等信息
export function GetNearestPurchaseInfoByCondition(data) {
  return request({
    url: 'Purchase/GetNearestPurchaseInfoByCondition',
    method: 'get',
    params: data
  })
}
// 导出采购单excel
export function ExportPurchaseOrderDetails(data) {
  return request({
    url: 'Purchase/ExportPurchaseOrderDetails',
    method: 'get',
    params: data
  })
}
// 导出采购单pdf
export function ExportPurchaseOrderDetailsToPdf(data) {
  return request({
    url: 'Purchase/ExportPurchaseOrderDetailsToPdf',
    method: 'get',
    params: data
  })
}
// 批量导出采购单pdf
export function ExportPurchaseOrderDetailsListToPdf(data) {
  return request({
    url: 'Purchase/ExportPurchaseOrderDetailsListToPdf',
    method: 'post',
    data: data
  })
}
// 完成订单
export function ComplatePurchaseOrder(data) {
  return request({
    url: 'Purchase/ComplatePurchaseOrder',
    method: 'post',
    data: data
  })
}

// 获取本位币
export function GetCreatePaymentOrgList(data) {
  return request({
    url: 'FinancialProcess/GetCreatePaymentOrgList',
    method: 'get',
    params: data
  })
}

// 货品信息检查接口
export function ProductsDataCheck(data) {
  return request({
    url: '/erp/BasicsDataSync/ProductsDataCheck',
    method: 'post',
    data
  })
}

// 货品信息同步接口
export function ProductDataSync(data) {
  return request({
    url: '/erp/BasicsDataSync/ProductDataSync',
    method: 'post',
    data
  })
}

// 推送WMS
export function PushPurchaseOrder(data) {
  return request({
    url: '/erp/PurchaseApplyOrder/PushPurchaseOrder',
    method: 'post',
    data
  })
}

// 取消推送WMS
export function RecallPurchaseOrder(data) {
  return request({
    url: '/erp/PurchaseApplyOrder/RecallPurchaseOrder',
    method: 'post',
    data
  })
}

// 引用申请单整合数据
const MappingCGPlannedDetails = function (data) {
  return request({
    url: '/erp/PurchaseOrder/MappingCGPlannedDetails',
    method: 'post',
    data
  })
}

// 推送
const BatchPush = function (data) {
  return request({
    url: '/erp/PurchaseOrder/BatchPush',
    method: 'post',
    data
  })
}

// 拆单
const SplitPurchaseOrder = function (data) {
  return request({
    url: '/erp/PurchaseOrder/SplitPurchaseOrder',
    method: 'post',
    data
  })
}
// 过滤仓库下拉列表
const GetPurchaseWarehouseList = function (data) {
  return request({
    url: 'Purchase/GetPurchaseWarehouseList',
    method: 'get',
    params: data
  })
}
// 内部交易特殊仓库采购单创建分销单
const CreateByInternalPurchaseSpecialWarehouse = function (data) {
  return request({
    url: 'ManualOrder/CreateByInternalPurchaseSpecialWarehouse',
    method: 'post',
    data
  })
}
// 保存附件列表
const ApproveEndUploadFile = function (data) {
  return request({
    url: 'erp/PurchaseOrder/ApproveEndUploadFile',
    method: 'post',
    data
  })
}

// 查看浮动明细
const GetProductCost = function (data) {
  return request({
    url: 'erp/PlannedOrder/GetProductCost',
    method: 'get',
    params: data
  })
}

const ExportPurchaseOrderList = function (data) {
  return request({
    url: 'Purchase/ExportPurchaseOrderList',
    isStringfy: true,
    method: 'get',
    params: data
  })
}

const ExportPurchaseStockinNumOrderList = function (data) {
  return request({
    url: 'Purchase/ExportPurchaseStockinNumOrderList',
    isStringfy: true,
    method: 'get',
    params: data
  })
}

const ExportActivityPurchaseOrderDetails = function (data) {
  return request({
    url: 'Purchase/ExportActivityPurchaseOrderDetails',
    isStringfy: true,
    method: 'get',
    params: data
  })
}

export default {
  SplitPurchaseOrder,
  BatchPush,
  GetCGInternalTransaction,
  GetPurchaseOrderList,
  GetPurchaseOrderDetail,
  GetPendingPurchaseOrderList,
  GetPendingPurchaseOrder,
  EditPurchaseOrder,
  TypingPurchaseOrder,
  Commit,
  GetPurchaseDetailPageList,
  GetStockInDetails,
  GetStockOutDetails,
  GetSalesOrderDetails,
  ExportPurchaseDetailPageList,
  ExportPurchaseOrderDetails,
  ExportPurchaseOrderDetailsToPdf,
  ComplatePurchaseOrder,
  GetNewPurchaseOrderDetail,
  PurchaseOrderQuery,
  GetNearestPurchaseInfoByCondition,
  GetCreatePaymentOrgList,
  GetPaymentFromRequestByNo,
  ProductsDataCheck,
  ProductDataSync,
  PushPurchaseOrder,
  RecallPurchaseOrder,
  MappingCGPlannedDetails,
  GetPurchaseWarehouseList,
  CreateByInternalPurchaseSpecialWarehouse,
  ApproveEndUploadFile,
  ExportPurchaseOrderDetailsListToPdf,
  GetProductCost,
  ExportPurchaseOrderList,
  ExportPurchaseStockinNumOrderList,
  ExportActivityPurchaseOrderDetails
}

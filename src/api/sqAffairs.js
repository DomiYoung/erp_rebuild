// 商丘事务
import request from '@/utils/request'

// 获取退货申请列表
export function GetRefundPageList(data) {
  return request({
    url: 'BHRefund/GetRefundPageList',
    method: 'get',
    params: data
  })
}

// 推送旺店通
export function PushToWdt(data) {
  return request({
    url: 'BHRefund/PushToWdt',
    method: 'post',
    data
  })
}

// 递交商丘
export function PushToMinquan(data) {
  return request({
    url: 'BHRefund/PushToMinquan',
    method: 'post',
    data
  })
}

// 同步商品信息
export function SynRefundGoods(data) {
  return request({
    url: 'BHRefund/SynRefundGoods',
    method: 'post',
    data
  })
}

// 退货详情
export function GetRefundDetail(data) {
  return request({
    url: 'BHRefund/GetRefundDetail',
    method: 'get',
    params: data
  })
}

// 收货详情
export function GetRefundReceiveDetail(data) {
  return request({
    url: 'BHRefund/GetRefundReceiveDetail',
    method: 'get',
    params: data
  })
}

// 旺店通退货入库详情
export function GetWdtRefundStockInDetail(data) {
  return request({
    url: 'BHRefund/GetWdtRefundStockInDetail',
    method: 'get',
    params: data
  })
}

// 旺店通调拨入库详情
export function GetWdtStockInTransfer(data) {
  return request({
    url: 'BHRefund/GetWdtStockInTransfer',
    method: 'get',
    params: data
  })
}

// 操作日志
export function GetRefundOperationLog(data) {
  return request({
    url: 'BHRefund/GetRefundOperationLog',
    method: 'get',
    params: data
  })
}

// 取消退货
export function CancelRefund(data) {
  return request({
    url: 'BHRefund/CancelRefund',
    method: 'post',
    data
  })
}
// 转退巨沃
export function PushToGwall(data) {
  return request({
    url: 'BHRefund/PushToGwall',
    method: 'post',
    data
  })
}

// 收货补单通知列表list
export function GetReceivingSupplementList(data) {
  return request({
    url: '/erp/RefundApply/GetReceivingSupplementList',
    method: 'get',
    params: data
  })
}
//  批量补单
export function SupplementCheckByIds(data) {
  return request({
    url: '/erp/SaleReturnOrder/SupplementCheckByIds',
    method: 'post',
    data
  })
}
// 导出收货补单通知列表
export function ExportReceivingSupplementList(data) {
  return request({
    url: '/erp/RefundApply/ExportReceivingSupplementList',
    method: 'post',
    responseType: 'blob',
    data
  })
}
// 导出已登记待入库通知列表
export function ExportPackageRegistrationList(data) {
  return request({
    url: '/erp/RefundApply/ExportPackageRegistrationList',
    method: 'post',
    responseType: 'blob',
    data
  })
}
// 已登记待入库通知列表list
export function GetPackageRegistrationList(data) {
  return request({
    url: '/erp/RefundApply/GetPackageRegistrationList',
    method: 'get',
    params: data
  })
}
/* 拦截胡回退通知 */

// 拦截列表list
export function GetInterceptPageList(data) {
  return request({
    url: 'BHRefundIntercept/GetInterceptPageList',
    method: 'get',
    params: data
  })
}

// 导出拦截列表list
export function ExportInterceptList(data) {
  return request({
    url: 'BHRefundIntercept/ExportInterceptList',
    method: 'get',
    params: data
  })
}

// 商丘退货历史备注
export function GetRemarkHistoryById(data) {
  return request({
    url: 'BHRefundIntercept/GetRemarkHistoryById',
    method: 'get',
    params: data
  })
}

// 添加备注
export function AddRemark(data) {
  return request({
    url: 'BHRefundIntercept/AddRemark',
    method: 'post',
    data
  })
}

// 关闭
export function CloseInterceptOrders(data) {
  return request({
    url: 'BHRefundIntercept/CloseInterceptOrders',
    method: 'post',
    data
  })
}

// 获取商品信息
export function GetGoodsListById(data) {
  return request({
    url: 'BHRefundIntercept/GetGoodsListById',
    method: 'get',
    params: data
  })
}

// 异常处理修改
export function SaveNCRefunndErrorInfo(data) {
  return request({
    url: 'erp/NCRefunnd/SaveNCRefunndErrorInfo',
    method: 'post',
    data
  })
}

// TK单异常 刷新
export function RefreshNCRefunndErrorInfo(data) {
  return request({
    url: 'erp/NCRefunnd/RefreshNCRefunndErrorInfo',
    method: 'get',
    params: data
  })
}

// TK单明细数据
export function GetRefoundAndStockoutDetail(data) {
  return request({
    url: 'erp/NCRefunnd/GetRefoundAndStockoutDetail',
    method: 'get',
    params: data
  })
}


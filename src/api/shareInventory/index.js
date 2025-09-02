/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-09-28 10:29:39
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-16 10:07:36
 */
import request from '@/utils/request'

// 导入商品保存
const ImportGoodsTransferApplyList = function(data) {
  return request({
    url: 'erp/GoodsTransferApply/ImportGoodsTransferApplyList',
    method: 'post',
    data
  })
}

// 查询调拨申请单详情/api/erp/TransferApplyOrder/GetTransferApplyOrderDetails
const GetTransferApplyOrderDetails = function(data) {
  return request({
    url: 'erp/TransferApplyOrder/GetTransferApplyOrderDetails',
    method: 'get',
    params: data
  })
}

// 批量推送
const BatchPush = function(data) {
  return request({
    url: 'erp/TransferApplyOrder/BatchPush',
    method: 'post',
    data
  })
}

// 获取大仓仓库
const GetBigWarehouses = function(data) {
  return request({
    url: 'erp/TransferApplyOrder/GetBigWarehouses',
    method: 'get',
    params: data
  })
}

// 换货单去处理
const ProcessExchangeOrder = function(data) {
  return request({
    url: 'erp/ErpaExchangeOrder/ProcessExchangeOrder',
    method: 'post',
    data
  })
}
export default {
  ImportGoodsTransferApplyList,
  GetTransferApplyOrderDetails,
  BatchPush,
  GetBigWarehouses,
  ProcessExchangeOrder
}

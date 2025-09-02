/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-08-04 16:22:55
 * @LastEditors: your name
 * @LastEditTime: 2023-01-06 13:13:19
 */
import request from '@/utils/request'
// 备用金打款列表已打款合计
const GetPettyCashRemittanceSummary = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/GetPettyCashRemittanceSummary',
    method: 'post',
    data
  })
}
// 判断当前支付宝账号是否已有记录
const CheckAccountRecord = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/CheckAccountRecord',
    method: 'get',
    params: data
  })
}
// 判断客户网名是否已有记录
const CheckNickNameRecord = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/CheckNickNameRecord',
    method: 'get',
    params: data
  })
}
// 客户网名重复记录列表
const GetPettyListByWangWangId = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/GetPettyListByWangWangId',
    method: 'get',
    params: data
  })
}
// 支付宝账号重复记录列表
const GetPettyListByAlipayNo = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/GetPettyListByAlipayNo',
    method: 'get',
    params: data
  })
}
// 根据JY单获取仓库店铺等信息
const GetTradeInfoByTradeNo = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/GetTradeInfoByTradeNo',
    method: 'get',
    params: data
  })
}
// 分配TK单
const DistributionAmount = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/DistributionAmount',
    method: 'post',
    data
  })
}
// 获取仓库列表
const GetpettyCashWarehouseList = function(data) {
  return request({
    url: 'nc/BaseData/GetWarehouseList/warehouse',
    method: 'get',
    params: data
  })
}
// 获取店铺列表
const GetpettyCashGetShopList = function(data) {
  return request({
    url: 'nc/BaseData/GetShopList/shop',
    method: 'get',
    params: data
  })
}
// 保存备用金打款批量导出确认
const PettyCashBatchRelateAlipay = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/PettyCashBatchRelateAlipay',
    method: 'post',
    data
  })
}
// 删除备用金打款批量导出确认
const DeletePettyCashExportById = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/DeletePettyCashExportById',
    method: 'post',
    data
  })
}
// 查询未确认支付流水列表
const GetAlipayTransList = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/GetAlipayTransList',
    method: 'get',
    params: data
  })
}
// 手动认领历史流水列表
const GetAlipayHisTransList = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/GetAlipayHisTransList',
    method: 'get',
    params: data
  })
}
// 保存手动认领打款流水
const PettyCashRelateAlipay = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/PettyCashRelateAlipay',
    method: 'post',
    data
  })
}
// 手动同步TK单
const SycnRefundOrderManually = function(data) {
  return request({
    url: 'RefundOrder/SycnRefundOrderManually',
    method: 'post',
    data
  })
}
// 打款标记/取消标记
const SetPettyCashStatus = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/SetPettyCashStatus',
    method: 'post',
    data
  })
}

// 打款标记/取消标记
const SavePettyCashRemittance = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/SavePettyCashRemittance',
    method: 'post',
    data
  })
}

// 根据原始单号获取订单信息
const GetTradeInfoBySrcTid = function(data) {
  return request({
    url: 'nc/PettyCashRemittance/GetTradeInfoBySrcTid',
    method: 'get',
    params: data
  })
}

export default {
  GetPettyCashRemittanceSummary,
  CheckAccountRecord,
  CheckNickNameRecord,
  GetTradeInfoByTradeNo,
  DistributionAmount,
  GetpettyCashWarehouseList,
  GetpettyCashGetShopList,
  PettyCashBatchRelateAlipay,
  GetAlipayTransList,
  GetAlipayHisTransList,
  PettyCashRelateAlipay,
  DeletePettyCashExportById,
  GetPettyListByWangWangId,
  GetPettyListByAlipayNo,
  SycnRefundOrderManually,
  SetPettyCashStatus,
  SavePettyCashRemittance,
  GetTradeInfoBySrcTid
}

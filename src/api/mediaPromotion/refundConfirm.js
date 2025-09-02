/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-01-08 18:24:54
 * @LastEditors: WangQi
 * @LastEditTime: 2022-09-07 09:51:42
 */
import request from '@/utils/request'

// 导入优惠券
const CouponUpload = function(data) {
  return request({
    url: 'CelebPromote//CouponUpload',
    method: 'post',
    data: data
  })
}

// 保存新增优惠券
const CouponEdit = function(data) {
  return request({
    url: 'CelebPromote/CouponEdit',
    method: 'post',
    data: data
  })
}
// 查看优惠券
const GetCouponData = function(data) {
  return request({
    url: 'CelebPromote/GetCouponData',
    method: 'get',
    params: data
  })
}

// 识别优惠券截图
const GetCouponByImg = function(data) {
  return request({
    url: 'CelebPromote/GetCouponByImg',
    method: 'get',
    params: data
  })
}
// 产品下拉列表
const GetProductSelects = function(data) {
  return request({
    url: 'CelebPromote/GetProductSelects',
    method: 'get',
    params: data
  })
}
// 验证优惠券
const CheckHasExistCoupon = function(data) {
  return request({
    url: 'CelebPromote/CheckHasExistCoupon',
    method: 'get',
    params: data
  })
}
// 优惠券列表
const GetCouponCommissionList = function(data) {
  return request({
    url: 'CelebPromote/GetCouponCommissionList',
    method: 'get',
    params: data
  })
}
// 保存修改结算周期、返佣金额、状态
const ModifyCommission = function(data) {
  return request({
    url: 'CelebPromote/ModifyCommission',
    method: 'post',
    data: data
  })
}
// 优惠券明细
const GetCouponSummary = function(data) {
  return request({
    url: 'CelebPromote/GetCouponSummary',
    method: 'get',
    params: data
  })
}
// 优惠券详情明细列表查询
const GetCouponDetailList = function(data) {
  return request({
    url: 'celeb/CelebPromote/GetCouponDetailList',
    method: 'get',
    params: data
  })
}
// 优惠券详情明细列表导出
const ExportCouponDetailList = function(data) {
  return request({
    url: 'celeb/CelebPromote/ExportCouponDetailList',
    method: 'get',
    params: data,
    responseType: 'blob'
  })
}
// 导出优惠券列表成交/重复订单明细
export function ExportCouponByWorkNo(data) {
  return request({
    url: 'celeb/CelebPromote/ExportCouponByWorkNo',
    method: 'get',
    params: data,
    responseType: 'blob'
  })
}
export default {
  CouponUpload,
  CouponEdit,
  GetCouponByImg,
  GetProductSelects,
  GetCouponCommissionList,
  ModifyCommission,
  GetCouponData,
  GetCouponSummary,
  GetCouponDetailList,
  ExportCouponDetailList,
  CheckHasExistCoupon,
  ExportCouponByWorkNo
}

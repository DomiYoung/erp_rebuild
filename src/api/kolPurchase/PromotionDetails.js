/*
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-17 19:38:21
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-18 11:09:17
 * @FilePath: \oak\src\api\kolPurchase\PromotionDetails.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 结算确认
export function ConfirmSettlementInfo(data) {
  return request({
    url: 'celeb/KolPurchase/ConfirmSettlementInfo',
    method: 'post',
    data
  })
}

// 取消合作
export function CancelCelebWork(data) {
  return request({
    url: 'celeb/KolPurchase/CancelCelebWork',
    method: 'post',
    data
  })
}

// 获取发布详情
export function GetWorkLaunch(data) {
  return request({
    url: 'celeb/KolPurchase/GetWorkLaunch',
    method: 'get',
    params: data
  })
}

// 发布保存
export function SaveWorkLaunch(data) {
  return request({
    url: 'celeb/KolPurchase/SaveWorkLaunch',
    method: 'post',
    data
  })
}

// 获取推广记录发布列表
export function GetWorkAllLaunchList(data) {
  return request({
    url: '/celeb/KolPurchase/GetWorkAllLaunchList',
    method: 'get',
    params: data
  })
}

// 取消发布
export function CancelCelebLaunch(data) {
  return request({
    url: 'celeb/KolPurchase/CancelCelebLaunch',
    method: 'get',
    params: data
  })
}

// 获取带货店铺
export function GetWorkBrandShop(data) {
  return request({
    url: 'celeb/KolPurchase/GetWorkBrandShop',
    method: 'get',
    params: data
  })
}

// 获取验收详情
export function GetWorkResult(data) {
  return request({
    url: '/celeb/KolPurchase/GetWorkResult',
    method: 'get',
    params: data
  })
}

// 验收保存
export function SaveWorkResult(data) {
  return request({
    url: 'celeb/KolPurchase/SaveWorkResult',
    method: 'post',
    data
  })
}

// 获取推广记录验收列表
export function GetWorkAllResultList(data) {
  return request({
    url: '/celeb/KolPurchase/GetWorkAllResultList',
    method: 'get',
    params: data
  })
}

// 强制取消
export function ForceCancelCelebWork(data) {
  return request({
    url: 'celeb/KolPurchase/ForceCancelCelebWork',
    method: 'post',
    data
  })
}

// 批量导入发布 (Auth) /api/KolPurchase/ImportBatchLaunch
export function ImportBatchLaunch(data) {
  return request({
    url: 'celeb/KolPurchase/ImportBatchLaunch',
    method: 'post',
    data
  })
}

// 发送 brief /api/celeb/CelebPromoteWorkRecord/PromoteWorkSendBrief
export function PromoteWorkSendBrief(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/PromoteWorkSendBrief',
    method: 'post',
    data
  })
}

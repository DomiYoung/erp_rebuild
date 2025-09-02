/*
 * @Descripttion: 推广详情
 * @Author: etong
 * @Date: 2022-02-18 14:02:04
 * @LastEditors: WangQi
 * @LastEditTime: 2022-02-22 20:06:54
 */
import request from '@/utils/request'
// 推广详情
const GetExecuteDetail4Promote = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteDetail4Promote',
    method: 'get',
    params: data
  })
}
// 推广挂链效果详情
const GetExecuteResultDetail4HasLink = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteResultDetail4HasLink',
    method: 'get',
    params: data
  })
}
// 推广不挂链效果详情
const GetExecuteResultDetail4NoLink = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteResultDetail4NoLink',
    method: 'get',
    params: data
  })
}
// 结算详情
const GetExecuteSettlementDetail = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteSettlementDetail',
    method: 'get',
    params: data
  })
}
// 直播详情
const GetExecuteDetail4Live = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteDetail4Live',
    method: 'get',
    params: data
  })
}
// 直播推广效果详情
const GetExecuteDetail4LiveWork = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteDetail4LiveWork',
    method: 'get',
    params: data
  })
}
export default {
  GetExecuteDetail4Promote,
  GetExecuteDetail4Live,
  GetExecuteResultDetail4HasLink,
  GetExecuteResultDetail4NoLink,
  GetExecuteDetail4LiveWork,
  GetExecuteSettlementDetail
}

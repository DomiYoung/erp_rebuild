/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-10-17 11:16:32
 * @LastEditors: WangQi
 * @LastEditTime: 2022-10-17 15:42:27
 */
import request from '@/utils/request'

// 授权调试列表页
export function QueryLoginAuthorizationList(data) {
  return request({
    url: 'uias/LoginAuthorization/QueryLoginAuthorizationList',
    method: 'get',
    params: data
  })
}
// 调试记录列表页
export function GetDebugLog(data) {
  return request({
    url: 'uias/LoginAuthorization/GetDebugLog',
    method: 'get',
    params: data
  })
}
// 生成授权链接
const CreateAuthorizationLink = function(data) {
  return request({
    url: 'uias/LoginAuthorization/CreateAuthorizationLink',
    method: 'post',
    data: data
  })
}
// 更新授权链接
const UpdateAuthorizationLink = function(data) {
  return request({
    url: 'uias/LoginAuthorization/UpdateAuthorizationLink',
    method: 'post',
    data: data
  })
}
// 确认授权
const ConfirmAuthorization = function(data) {
  return request({
    url: 'uias/LoginAuthorization/ConfirmAuthorization',
    method: 'post',
    data: data
  })
}
// 生成调试
const StartDebug = function(data) {
  return request({
    url: 'uias/LoginAuthorization/StartDebug',
    method: 'post',
    data: data
  })
}
// 结束调试
const EndDebug = function(data) {
  return request({
    url: 'uias/LoginAuthorization/EndDebug',
    method: 'post',
    data: data
  })
}
export default{
  QueryLoginAuthorizationList,
  GetDebugLog,
  CreateAuthorizationLink,
  UpdateAuthorizationLink,
  ConfirmAuthorization,
  StartDebug,
  EndDebug
}

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-03-17 13:53:08
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-17 14:54:41
 */
import request from '@/utils/request'

// API管理状态开关
export function PlatformApiOnOff(data) {
  return request({
    url: 'erp/PlatformManagement/PlatformApiOnOff',
    method: 'post',
    data: data
  })
}
// 平台系统管理状态开关
export function PlatformSystemOnOff(data) {
  return request({
    url: 'erp/PlatformManagement/PlatformSystemOnOff',
    method: 'post',
    data: data
  })
}
// 分发列表重新推送
export function CheckPayAccount(data) {
  return request({
    url: 'erp/DataDistribution/Retry',
    method: 'post',
    data: data
  })
}

/*
 * @Author: etong
 * @Date: 2021-04-29 15:29:55
 * @LastEditTime: 2023-02-24 15:28:49
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\api\jjFlowModule\jjFlowConfigList.js
 * Think first, Program later
 */

import request from '@/utils/request'

// 查询审批单列表
const GetInstancePageList = function (data) {
  return request({
    url: 'approve/JJFlow/GetInstancePageList',
    method: 'get',
    params: data
  })
}
// 批量转交
const TransferFlows = function (data) {
  return request({
    url: 'approve/JJFlow/TransferFlows',
    method: 'post',
    data: data
  })
}
export default {
  GetInstancePageList,
  TransferFlows
}

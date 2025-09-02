/*
 * @Author: etong
 * @Date: 2021-04-29 15:29:55
 * @LastEditTime: 2022-07-07 13:56:29
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\jjFlowModule\jjFlowConfig.js
 * Think first, Program later
 */

import request from '@/utils/request'

// 查询流程模板xml bpmxml
const DegineBPMXMLDetail = function(data) {
  return request({
    url: 'approve/JJFlow/DegineBPMXMLDetail',
    method: 'get',
    params: data
  })
}

// 保存流程模板xml bpmxml
const SaveBPMDesign = function(data) {
  return request({
    url: 'approve/JJFlow/SaveBPMDesign',
    method: 'post',
    data: data
  })
}

// 删除
const DeleteDictCodeById = function(data) {
  return request({
    url: 'approve/JJFlow/DeleteDictCodeById',
    method: 'post',
    data: data
  })
}

export default {
  DegineBPMXMLDetail,
  SaveBPMDesign,
  DeleteDictCodeById
}

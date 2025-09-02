/*
 * @Author: etong
 * @Date: 2021-04-28 11:43:23
 * @LastEditTime: 2022-07-07 13:55:03
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\jjFlowModule\bpmVariableList.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 查询业务类型
const GetDictCodePageList = function(data) {
  return request({
    url: 'approve/JJFlow/GetDictCodePageList',
    method: 'get',
    params: data
  })
}

// 保存变量
const SaveDictCode = function(data) {
  return request({
    url: 'approve/JJFlow/SaveDictCode',
    method: 'post',
    data: data
  })
}

// 编辑获取流程变量
const GetDictCodeDetail = function(data) {
  return request({
    url: 'approve/JJFlow/GetDictCodeDetail',
    method: 'get',
    params: data
  })
}

// 删除
const DeleteDictCodeById = function(data) {
  return request({
    url: 'approve/JJFlow/DeleteDictCodeById/' + data,
    method: 'post'
  })
}

export default {
  GetDictCodePageList,
  SaveDictCode,
  GetDictCodeDetail,
  DeleteDictCodeById
}

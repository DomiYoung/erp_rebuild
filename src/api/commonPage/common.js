/*
 * @Author: etong
 * @Date: 2021-08-05 18:43:07
 * @LastEditTime: 2022-05-09 10:46:36
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\commonPage\common.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 根据id删除主表和对应明细
const DeleteDocumentById = function(data) {
  const { module = 'doc', params } = data
  return request({
    url: module + '/Documents/DeleteDocumentById',
    method: 'post',
    data: params
  })
}

// 根据上游docModel查询下游选项
const QueryTabList = function(data) {
  return request({
    url: 'doc/Query/QueryTabList',
    method: 'post',
    data
  })
}

export default {
  DeleteDocumentById,
  QueryTabList
}

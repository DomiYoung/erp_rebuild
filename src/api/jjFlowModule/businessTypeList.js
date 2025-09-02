/*
 * @Author: etong
 * @Date: 2021-04-28 11:43:23
 * @LastEditTime: 2021-04-28 15:54:29
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\jjFlowModule\businessTypeList.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 查询业务类型
const GetMappingPageList = function(data) {
  return request({
    url: 'approve/JJFlow/GetMappingPageList',
    method: 'get',
    params: data
  })
}

// 保存业务类型
const SaveMapping = function(data) {
  return request({
    url: 'approve/JJFlow/SaveMapping',
    method: 'post',
    data: data
  })
}

export default {
  SaveMapping,
  GetMappingPageList
}

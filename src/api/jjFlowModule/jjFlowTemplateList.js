/*
 * @Author: etong
 * @Date: 2021-04-28 11:43:23
 * @LastEditTime: 2022-07-07 13:53:57
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\jjFlowModule\jjFlowTemplateList.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 查询模板列表
const GetTemplatePageList = function(data) {
  return request({
    url: 'approve/JJFlow/GetTemplatePageList',
    method: 'get',
    params: data
  })
}

// 查询业务类型
const GetMappingPageList = function(data) {
  return request({
    url: 'approve/JJFlow/GetMappingPageList',
    method: 'get',
    params: data
  })
}

// 保存模板
const SaveTemplate = function(data) {
  return request({
    url: 'approve/JJFlow/SaveTemplate',
    method: 'post',
    data: data
  })
}

// 删除模板
const DeleteTemplateById = function(data) {
  return request({
    url: 'approve/JJFlow/DeleteTemplateById/' + data,
    method: 'post'
  })
}

// 查询业务流程模板明细
const GetTemplateDetail = function(data) {
  return request({
    url: 'approve/JJFlow/GetTemplateDetail',
    method: 'get',
    params: data
  })
}
// 根据url查询路由
const SearchByUrl = function(data) {
  return request({
    url: 'approve/JJFlow/SearchByUrl',
    method: 'get',
    params: data
  })
}

export default {
  GetTemplatePageList,
  GetMappingPageList,
  SaveTemplate,
  DeleteTemplateById,
  GetTemplateDetail,
  SearchByUrl
}

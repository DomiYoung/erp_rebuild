/*
 * @Author: etong
 * @Date: 2022-07-20 09:53:16
 * @LastEditTime: 2022-07-26 14:14:51
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\toolBox\generalFileRoleConf.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 查询角色模板列表
export function GetGeneralUploadTemplateForRoleList(data) {
  return request({
    url: 'GeneralUpload/GetGeneralUploadTemplateForRoleList',
    method: 'get',
    params: data
  })
}

// 获取模板下对应的角色
export function GetTemplateAndRoleByTemplateId(data) {
  return request({
    url: 'GeneralUpload/GetTemplateAndRoleByTemplateId',
    method: 'get',
    params: data
  })
}

// 设置模板 角色关联
export function SaveTemplateAndRoleRelationship(data) {
  return request({
    url: 'GeneralUpload/SaveTemplateAndRoleRelationship',
    method: 'post',
    data
  })
}

// 根据角色名称 角色code 获取角色列表
export function GetRolesForTemplateByCodeOrName(data) {
  return request({
    url: 'GeneralUpload/GetRolesForTemplateByCodeOrName',
    method: 'get',
    params: data
  })
}

// 删除模板和角色关系
export function DeleteRelationshipBetweenTemplateAndRole(data) {
  return request({
    url: 'GeneralUpload/DeleteRelationshipBetweenTemplateAndRole',
    method: 'post',
    data
  })
}

// 角色和模板的(关联)状态开关接口
export function ToggleStatusBetweenTemplateAndRole(data) {
  return request({
    url: 'GeneralUpload/ToggleStatusBetweenTemplateAndRole',
    method: 'post',
    data
  })
}

// 获取所有模板
export function GetAllTemplate(data) {
  return request({
    url: 'GeneralUpload/GetAllTemplate',
    method: 'get',
    params: data
  })
}

// 复制角色
export function CopyTemplateRoleToAnotherTemplate(data) {
  return request({
    url: 'GeneralUpload/CopyTemplateRoleToAnotherTemplate',
    method: 'post',
    data
  })
}

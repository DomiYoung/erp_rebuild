/*
 * @Author: etong
 * @Date: 2022-07-20 09:53:16
 * @LastEditTime: 2023-12-06 15:02:45
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\api\toolBox\generalFileTemConf.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 查询通用文件配置列表
export function GetGeneralUploadConfigList(data) {
  return request({
    url: 'GeneralUpload/GetGeneralUploadConfigList',
    method: 'get',
    params: data
  })
}

// 查询通用文件配置详情
export function GetGeneralUploadConfigDetail(data) {
  return request({
    url: 'GeneralUpload/GetGeneralUploadConfigDetail',
    method: 'get',
    params: data
  })
}

// 查询通用文件配置删除
export function DeleteGeneralUploadConfig(data) {
  return request({
    url: 'GeneralUpload/DeleteGeneralUploadConfig',
    method: 'post',
    data
  })
}

// 查询通用文件配置保存
export function SaveGeneralUploadConfig(data) {
  return request({
    url: 'GeneralUpload/SaveGeneralUploadConfig',
    method: 'post',
    data
  })
}

// 分配路径下拉数据源
export function QueryTemplatePath(data) {
  return request({
    url: 'GeneralUpload/QueryTemplatePath',
    method: 'get',
    params: data
  })
}

// 文件上传模板状态切换
export function ToggleTemplateStatus(data) {
  return request({
    url: 'GeneralUpload/ToggleTemplateStatus',
    method: 'post',
    data
  })
}

// 更新文件分配路径
export function UpdateTemplateFileCategoryPath(data) {
  return request({
    url: 'GeneralUpload/UpdateTemplateFileCategoryPath',
    method: 'post',
    data
  })
}

// 模板远程搜索下拉列表
export function GetGeneralUploadFileList(data) {
  return request({
    url: 'GeneralUpload/GetGeneralUploadFileList',
    method: 'post',
    data
  })
}

/*
 * @Author: etong
 * @Date: 2022-03-16 19:46:29
 * @LastEditTime: 2022-07-27 15:29:44
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\toolBox\GeneralFileUpload.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 查询文件上传记录
export function GetGeneralUploadFileInfoPageList(data) {
  return request({
    url: 'GeneralUpload/GetGeneralUploadFileInfoPageList',
    method: 'get',
    params: data
  })
}

// 上传文件
export function GeneralUploadFile(data) {
  return request({
    url: 'GeneralUpload/GeneralUploadFile',
    method: 'post',
    data
  })
}

// 上传文件不用选择模板
export function GeneralUploadFile_New(data) {
  return request({
    url: 'GeneralUpload/GeneralUploadFile_New',
    method: 'post',
    data
  })
}
// 上传文件并导入
export function GeneralUploadExecuteFile(data) {
  return request({
    url: 'GeneralUpload/GeneralUploadExecuteFile',
    method: 'post',
    data
  })
}

// 上传文件并导入
export function GeneralUploadExecuteFileWithCheck(data) {
  return request({
    url: 'GeneralUpload/GeneralUploadExecuteFileWithCheck',
    method: 'post',
    data
  })
}

// 删除上传文件
export function DeleteUploadFile(data) {
  return request({
    url: 'GeneralUpload/DeleteUploadFile',
    method: 'post',
    data
  })
}

// 导出
export function ExportFileInfoDetailPageList(data) {
  return request({
    url: 'GeneralUpload/ExportFileInfoDetailPageList',
    method: 'get',
    params: data
  })
}

// 查看导入历史

export function GetGeneralUploadFilePageList(data) {
  return request({
    url: 'GeneralUpload/GetGeneralUploadFilePageList',
    method: 'get',
    params: data
  })
}

// 模板对应的路径树
export function GetFileCategoryTree(data) {
  return request({
    url: 'GeneralUpload/GetFileCategoryTree',
    method: 'get',
    params: data
  })
}

// 根据当前角色获取模板
export function GetTemplateInfoForCurrentUser(data) {
  return request({
    url: 'GeneralUpload/GetTemplateInfoForCurrentUser',
    method: 'get',
    params: data
  })
}


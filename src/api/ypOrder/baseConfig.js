/*
 * @Author: etong
 * @Date: 2021-04-08 13:46:51
 * @LastEditTime: 2025-02-11 17:40:35
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\api\ypOrder\baseConfig.js
 * Think first, Program later
 */
import request from '@/utils/request'
/**
 * @description: 查询样品下单目的配置列表数据
 * @param {*} data
 * @return {*}
 */
const GetGoodsSamplePurposeConfigList = function(data) {
  return request({
    url: 'GoodsSampleConfig/GetGoodsSamplePurposeConfigList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 查询样品下单用途配置列表数据
 * @param {*} data
 * @return {*}
 */
const GetGoodsSampleUseConfigList = function(data) {
  return request({
    url: 'GoodsSampleConfig/GetGoodsSampleUseConfigList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 查询样品下单部门用途配置列表数据
 * @param {*} data
 * @return {*}
 */
const GetGoodsSampleDeptUseConfigList = function(data) {
  return request({
    url: 'GoodsSampleConfig/GetGoodsSampleDeptUseConfigList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 获取所有部门列表
 * @param {*} data
 * @return {*}
 */
const GetDeptList = function(data) {
  return request({
    url: 'GoodsSampleConfig/GetDeptList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 获取审核人列表
 * @param {*} data
 * @return {*}
 */
const GetAuditList = function(data) {
  return request({
    url: 'GoodsSampleConfig/GetAuditList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 保存用途
 * @param {*} data
 * @return {*}
 */
const SaveGoodsSampleUseConfig = function(data) {
  return request({
    url: 'GoodsSampleConfig/SaveGoodsSampleUseConfig',
    method: 'post',
    data: data
  })
}

/**
 * @description: 保存目的
 * @param {*} data
 * @return {*}
 */
const SaveGoodsSamplePurposeConfig = function(data) {
  return request({
    url: 'GoodsSampleConfig/SaveGoodsSamplePurposeConfig',
    method: 'post',
    data: data
  })
}

/**
 * @description: 保存部门用途
 * @param {*} data
 * @return {*}
 */
const SaveGoodsSampleDeptUseConfig = function(data) {
  return request({
    url: 'GoodsSampleConfig/SaveGoodsSampleDeptUseConfig',
    method: 'post',
    data: data
  })
}

/**
 * @description: 导出下单部门用途配置列表
 * @param {*} data
 * @return {*}
 */
const ExportGoodsSampleDeptUseConfigList = function(data) {
  return request({
    url: 'GoodsSampleConfig/ExportGoodsSampleDeptUseConfigList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 样品下单 2025-02-10  迭代
 * @param {*} data
 * @return {*}
 */

/**
 * @description: 保存用途
 * @param {*} data
 * @return {*}
 */
const SaveUse = function(data) {
  return request({
    url: 'maple/GoodsSampleConfig/SaveUse',
    method: 'post',
    data: data
  })
}

/**
 * @description: 禁用启用用途状态 (Auth)
 * @param {*} data
 * @return {*}
 */
const UpdataUseStatus = function(data) {
  return request({
    url: 'maple/GoodsSampleConfig/UpdataUseStatus',
    method: 'post',
    data: data
  })
}

/**
 * @description: 保存目的名称
 * @param {*} data
 * @return {*}
 */
const SavePurpose = function(data) {
  return request({
    url: 'maple/GoodsSampleConfig/SavePurpose',
    method: 'post',
    data: data
  })
}

/**
 * @description: 禁用启用目的状态
 * @param {*} data
 * @return {*}
 */

const UpdataPurposeStatus = function(data) {
  return request({
    url: 'maple/GoodsSampleConfig/UpdataPurposeStatus',
    method: 'post',
    data: data
  })
}

export default {
  GetGoodsSamplePurposeConfigList,
  GetGoodsSampleUseConfigList,
  GetGoodsSampleDeptUseConfigList,
  ExportGoodsSampleDeptUseConfigList,
  SaveGoodsSamplePurposeConfig,
  SaveGoodsSampleUseConfig,
  SaveGoodsSampleDeptUseConfig,
  GetDeptList,
  GetAuditList,
  SaveUse,
  UpdataUseStatus,
  SavePurpose,
  UpdataPurposeStatus
}

/*
 * @Descripttion: 
 * @version: 
 * @Author: cc
 * @Date: 2020-10-23 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2021-01-06 15:32:16
 */
import request from '@/utils/request'

// 保存复出境订单
const SaveSourceBondedStockOutInfo = function (data) {
  return request({
    url: 'wmsoak/SaveSourceBondedStockOutInfo',
    method: 'post',
    data: data
  })
}

// 查询复出境日志
const GetStockOutLogInfos = function (data) {
  return request({
    url: 'wmsoak/GetStockOutLogInfos',
    method: 'get',
    params: data
  })
}

// 查询复出境相关信息(出库)
const GetReturnExitOrder = function (data) {
  return request({
    url: 'wmsoak/GetReturnExitOrder',
    method: 'get',
    params: data
  })
}

// 复出境 旺店通出库单详情
const GetStockOutScheduleList = function (data) {
  return request({
    url: 'wmsoak/GetStockOutScheduleList',
    method: 'get',
    params: data
  })
}
// 复出境详情
const GetDetailByID = function (data) {
  return request({
    url: 'wmsoak/GetDetailByID',
    method: 'get',
    params: data
  })
}
// 取消复出境
const DeleteSourceBondedStockOutInfo = function (data) {
  return request({
    url: 'wmsoak/DeleteSourceBondedStockOutInfo',
    method: 'post',
    data: data
  })
}

// 导入
const ImportOutSourceBondedStockOutExcel = function (data) {
  return request({
    url: 'wmsoak/ImportOutSourceBondedStockOutExcel',
    method: 'post',
    data: data
  })
}
// 导出
const ExportOutSourceBondedStockOutExcelById = function (data) {
  return request({
    url: 'wmsoak/ExportOutSourceBondedStockOutExcelById',
    method: 'get',
    params: data
  })
}

// 获取旺店通源单数据
const GetWdtSourceOrderData = function (data) {
  return request({
    url: 'WmsStockOut/GetWdtSourceOrderData',
    method: 'get',
    params: data
  })
}

export default {
  SaveSourceBondedStockOutInfo,
  GetStockOutScheduleList,
  GetDetailByID,
  GetReturnExitOrder,
  GetStockOutLogInfos,
  DeleteSourceBondedStockOutInfo,
  ExportOutSourceBondedStockOutExcelById,
  ImportOutSourceBondedStockOutExcel,
  GetWdtSourceOrderData
}
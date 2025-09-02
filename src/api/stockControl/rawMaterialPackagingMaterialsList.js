/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-08-01 11:21:29
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-01 17:12:33
 */
import request from '@/utils/request'

/**
 * @description: 计算
 * @param {*} data
 * @return {*}
 */
export function ExecMrpGoodsNetDemandOperation(data) {
  return request({
    url: 'erp/MrpGoodsNetDemand/ExecMrpGoodsNetDemandOperation',
    method: 'get',
    params: data
  })
}

/**
 * @description: 列表
 * @param {*} data
 * @return {*}
 */
export function GetMrpGoodsNetDemandSumList(data) {
  return request({
    url: 'erp/MrpGoodsNetDemand/GetMrpGoodsNetDemandSumList',
    method: 'post',
    data
  })
}

/**
 * @description: 获取版本号 下拉
 * @param {*} data
 * @return {*}
 */
export function GetMrpGoodsNetDemandVersionList(data) {
  return request({
    url: 'erp/MrpGoodsNetDemand/GetMrpGoodsNetDemandVersionList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 导出
 * @param {*} data
 * @return {*}
 */
export function ExportMrpGoodsNetDemandList(data) {
  return request({
    url: 'erp/MrpGoodsNetDemand/ExportMrpGoodsNetDemandList',
    method: 'post',
    responseType: 'blob',
    data
  })
}

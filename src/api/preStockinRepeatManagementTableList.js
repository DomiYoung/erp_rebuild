/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-09-23 17:30:04
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-09-28 14:35:44
 * @FilePath: \oak\src\api\preStockinRepeatManagementTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

export function GetStockoutDetailsByOutsourceNo(data) {
  return request({
    url: 'erp/PreStockinRepeatManagement/GetStockoutDetailsByOutsourceNo',
    method: 'get',
    params: data
  })
}

// 预入库重复处理-批量推送
export function BatchPush(data) {
  return request({
    url: 'erp/PreStockinRepeatManagement/BatchPush',
    method: 'post',
    data: data
  })
}

// 批量其他入库
export function DoStockin(data) {
  return request({
    url: 'erp/PreStockinRepeatManagement/DoStockin',
    method: 'post',
    data: data
  })
}

// 预入库重复管理-做入库处理

export function PreDoStockin(data) {
  return request({
    url: 'erp/PreStockinRegisterManagement/DoStockin',
    method: 'post',
    data: data
  })
}


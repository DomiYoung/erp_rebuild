/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-01-03 19:48:11
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-01-09 15:28:55
 * @FilePath: \oak\src\api\distributionRefund\distributionRefundTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 客商主体列表数据
export function GetRefundSubjectList(data) {
  return request({
    url: 'fx/BalanceRefund/GetRefundSubjectList',
    method: 'post',
    data: data
  })
}

// 选择客商主体
export function GetCompanyArchiveList(data) {
  return request({
    url: 'fx/ApiCommon/GetCompanyArchiveList',
    method: 'get',
    params: data
  })
}

// 选择申请人
export function GetBaseUserList(data) {
  return request({
    url: 'fx/ApiCommon/GetBaseUserList',
    method: 'get',
    params: data
  })
}

// 查看详情
export function GetBalanceRefundDetails(data) {
  return request({
    url: 'fx/BalanceRefund/GetBalanceRefundDetails',
    method: 'get',
    params: data
  })
}

// 导入主体
export function ImportBalanceRefund(data) {
  return request({
    url: 'fx/BalanceRefund/ImportBalanceRefund',
    method: 'post',
    data: data
  })
}

// 复制时查询明细
export function GetBalanceRefundCopyDetails(data) {
  return request({
    url: 'fx/BalanceRefund/GetBalanceRefundCopyDetails',
    method: 'get',
    params: data
  })
}


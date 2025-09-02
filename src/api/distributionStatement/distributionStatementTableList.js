/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-01-17 10:11:05
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2023-12-18 11:32:40
 * @FilePath: \oak\src\api\distributionStatement\distributionStatementTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 客户网名下拉列表
export function GetBuyerNickList(data) {
  return request({
    url: 'recon/FxAccountApplication/GetBuyerNickList',
    method: 'get',
    params: data
  })
}

// 客户合同信息获取
export function GetCustomerInfo(data) {
  return request({
    url: 'recon/FxAccountApplication/GetCustomerInfo',
    method: 'get',
    params: data
  })
}

// 分销对账单明细查询
export function GetBalanceRefundDetails(data) {
  return request({
    url: 'recon/FxAccountApplication/GetBalanceRefundDetails',
    method: 'get',
    params: data
  })
}

// 远程搜索
export function GetCompanyCode(data) {
  return request({
    url: 'recon/FxAccountApplication/GetCompanyCode',
    method: 'get',
    params: data
  })
}

// 申请开票/申请线下开票
export function Create(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/Create',
    method: 'post',
    data
  })
}

// 查询销方
export function GetProviders(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/GetProviders',
    method: 'get',
    params: data
  })
}

// 开票申请列表查看详情
export function Detail(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/Detail',
    method: 'post',
    data
  })
}

// 开票申请列表主表删除
export function Delete(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/Delete',
    method: 'post',
    data
  })
}

// 申请开票/申请线下开票-逻辑校验
export function CreateCheck(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/CreateCheck',
    method: 'post',
    data
  })
}

// 重新开票
export function SetInvoiceRequest(data) {
  return request({
    url: 'invoice/Invoice/SetInvoiceRequest',
    method: 'post',
    data
  })
}

// 查询开票状态
export function QueryInvoiceStatus(data) {
  return request({
    url: 'InvoiceManagement/QueryInvoiceStatus',
    method: 'post',
    data
  })
}

/**
 * @description: 导入
 * @param {*} data
 * @return {*}
 */
export function DetailImport(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/DetailImport',
    method: 'post',
    data
  })
}

/**
 * @description: 销项发票红票相关接口 2023/05/05
 * @param {*} data
 * @return {*}
 */

// 发票详情
export function CodeDetail(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/CodeDetail',
    method: 'post',
    data
  })
}

/**
 * @description: 批量推送
 * @param {*} data
 * @return {*}
 */
export function PushDataToFlat(data) {
  return request({
    url: 'recon/FCSReceivables/PushDataToFlat',
    method: 'post',
    data
  })
}

// 销售渠道下拉列表
export function GetSalesChannelList(data) {
  return request({
    url: 'erp/Shop/GetSalesChannelList',
    method: 'get',
    params: data
  })
}

// 根据主体公司获取发票类型
export function GetInvoiceTypeByCompany(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/GetInvoiceTypeByCompany',
    method: 'get',
    params: data
  })
}
// 获取开票内容下拉
export function GetAdInvoiceAlias(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/GetAdInvoiceAlias',
    method: 'get',
    params: data
  })
}

// 获取形式发票列表
export function GetInvoiceDetail(data) {
  return request({
    url: 'invoice/Invoice/GetInvoiceDetail',
    method: 'get',
    params: data
  })
}
// 公司主体下拉数据源
export function GetCompanyList(data) {
  return request({
    url: 'erp/Shop/GetCompanyList',
    method: 'get',
    params: data
  })
}
/**
 * @description: 形式发票导入
 * @param {*} data
 * @return {*}
 */
export function ImportInvoice(data) {
  return request({
    url: 'invoice/Invoice/ImportInvoice',
    method: 'post',
    data
  })
}

/**
 * @description: 形式发票导出
 * @param {*} data
 * @return {*}
 */
export function ExportDetail(data) {
  return request({
    url: 'invoice/ErpaInvoiceApplication/ExportDetail',
    method: 'post',
    responseType: 'blob',
    data
  })
}

// 缙嘉内部集团的下拉数据源
export function GetJjGroupCompany(data) {
  return request({
    url: 'erp/CompanyArchive/GetJjGroupCompany',
    method: 'get',
    params: data
  })
}

// 线上开票导出
export function OnlineExportDetail(data) {
  return request({
    url: 'invoice/OnlineInvoiceApplication/ExportDetail',
    method: 'post',
    responseType: 'blob',
    data
  })
}

// 业务i分类
export function GetErpaBaseList(data) {
  return request({
    url: 'invoice/ErpaBase/GetList',
    method: 'post',
    data
  })
}

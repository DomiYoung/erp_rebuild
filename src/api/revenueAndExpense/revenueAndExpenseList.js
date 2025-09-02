/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-06-13 13:51:07
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-08-21 16:41:00
 * @FilePath: \oak\src\api\revenueAndExpense\revenueAndExpenseList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 新增或修改财务收支项目配置
export function CreateOrUpdate(data) {
  return request({
    url: 'nc/IncomeExpenseTemplate/CreateOrUpdate',
    method: 'post',
    data
  })
}

// 批量删除财务收支项目配置
export function Delete(data) {
  return request({
    url: 'nc/IncomeExpenseTemplate/Batch/Delete',
    method: 'post',
    data
  })
}

// 批量启用财务收支项目配置
export function Enable(data) {
  return request({
    url: 'nc/IncomeExpenseTemplate/Batch/Enable',
    method: 'post',
    data
  })
}

// 批量禁用财务收支项目配置
export function Disabled(data) {
  return request({
    url: 'nc/IncomeExpenseTemplate/Batch/Disabled',
    method: 'post',
    data
  })
}

// 获取所有客商
export function nccustomercode(data) {
  return request({
    url: 'nc/BaseData/GetNCCustomerCodeList/nccustomercode',
    method: 'get',
    params: data
  })
}

// 获取所有公司主体
export function shopcompnay(data) {
  return request({
    url: 'nc/BaseData/GetShopCompnayCodeList/shopcompnay',
    method: 'get',
    params: data
  })
}

// 获取店铺数据
export function shop(data) {
  return request({
    url: 'nc/BaseData/GetShopList/shop',
    method: 'get',
    params: data
  })
}

// 平台汇总支出和收入金额
export function GetShopAmount(data) {
  return request({
    url: 'nc/InComeExpenseSummary/GetShopAmount',
    method: 'post',
    data
  })
}

// 重新分类
export function ReclassifyAlipay(data) {
  return request({
    url: 'nc/InComeExpenseSummary/ReclassifyAlipay',
    method: 'post',
    data
  })
}

// 创建预记账
export function CreatePreAccounting(data) {
  return request({
    url: 'nc/AccountingVoucher/CreatePreAccounting',
    method: 'post',
    data
  })
}


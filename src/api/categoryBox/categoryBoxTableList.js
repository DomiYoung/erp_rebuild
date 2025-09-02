/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-04-06 14:09:25
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-07-20 13:50:05
 * @FilePath: \oak\src\api\categoryBox\categoryBoxTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 保存
export function SaveCategoryGoods(data) {
  return request({
    url: 'recon/JDCategoryGoods/SaveCategoryGoods',
    method: 'post',
    data,
  })
}

/**
 *  FCS 应收单
 */

// 批量删除
export function BatchDeleteReceivables(data) {
  return request({
    url: 'recon/FCSReceivables/BatchDeleteReceivables',
    method: 'post',
    data,
  })
}

/**
 *  FCS 对账单
 */

// 导入文件上传确认或者历史数据重新执行
export function CreateDocRecon(data) {
  return request({
    url: 'recon/PBShopBill/CreateDocRecon',
    method: 'post',
    data,
  })
}

// 删除对账单
export function DeleteDocRecon(data) {
  return request({
    url: 'recon/FcsBillRecon/DeleteDocRecon',
    method: 'post',
    data,
  })
}

// 执行对账
export function StartRecon(data) {
  return request({
    url: 'recon/FcsBillRecon/StartRecon',
    method: 'post',
    data,
  })
}

// 开票数据准备
export function CreateInvoiceData(data) {
  return request({
    url: 'recon/FcsBillRecon/CreateInvoiceData',
    method: 'post',
    data,
  })
}

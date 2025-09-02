/*
 * @Author: etong
 * @Date: 2023-06-27 15:03:40
 * @LastEditTime: 2023-06-27 15:03:54
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\api\stockControl\outCostCompare.js
 * Think first, Program later
 */
import request from '@/utils/request'

// 获取商品成本报价 和 实际委外单 包材、内料、加工成本的对比

export function GetContrastById(data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/GetContrastById',
    method: 'get',
    params: data
  })
}

// 商品成本报价 和 实际委外单 半成品明细的对比
export function GetContrastDetailsById(data) {
  return request({
    url: 'erp/CgNewProductQuotationPrice/GetContrastDetailsById',
    method: 'get',
    params: data
  })
}

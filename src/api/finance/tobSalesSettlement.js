/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-04-09 13:42:37
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-04-14 11:32:27
 * @FilePath: /oak/src/api/finance/tobSalesSettlement.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 根据店铺获取我方主体和对方主体
export function GetShopBusinessByShopNo(data) {
  return request({
    url: 'nc/ToBOrder/GetShopBusinessByShopNo',
    method: 'get',
    params: data
  })
}

// 根据to结算单 -生成结算单明细
export function CreateSettlement(data) {
  return request({
    url: 'nc/ToBOrder/CreateSettlement',
    method: 'post',
    data
  })
}

// tob结算订单列表--推送NC记账
export function PushJdSettleOrderToNc(data) {
  return request({
    url: 'nc/ToBOrder/PushJdSettleOrderToNc',
    method: 'post',
    data
  })
}

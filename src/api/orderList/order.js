/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-01-31 17:56:00
 * @LastEditors: WangQi
 * @LastEditTime: 2023-01-31 17:58:47
 */
import request from '@/utils/request'

const GetQNOrderList = function(data) {
  return request({
    url: 'OrderManager/GetQNOrderList',
    method: 'get',
    params: data
  })
}
const GetQNOrderDetailByTradeNo = function(data) {
  return request({
    url: 'OrderManager/GetQNOrderDetailByTradeNo',
    method: 'get',
    params: data
  })
}
export default{
  GetQNOrderList,
  GetQNOrderDetailByTradeNo
}

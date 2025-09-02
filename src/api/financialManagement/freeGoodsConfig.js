/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-07-10 13:28:37
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-13 11:09:18
 */
// 主赠品项目
import request from '@/utils/request'

// 模糊查询产品编号和名称
const GetLikeGoodsList = function (data) {
  return request({
    url: 'erp/FreeGoodsConfig/GetLikeGoodsList',
    method: 'get',
    params: data
  })
}

// 模糊查询产品编号和名称
const GetGoodsSuitesLogList = function (data) {
  return request({
    url: 'erp/FreeGoodsConfig/GetGoodsSuitesLogList',
    method: 'get',
    params: data
  })
}

export default {
  GetLikeGoodsList,
  GetGoodsSuitesLogList
}

/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-06-09 10:17:15
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-06-09 15:31:12
 * @FilePath: \oak\src\api\mediaPromotion\videoAuthorizationSettlementList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 右键，渲染发起结算的页面（查询数据)
const GetSettlementInfoByAuthorizeId = function(data) {
  return request({
    url: 'celeb/VideoAuthorizationSettlement/GetSettlementInfoByAuthorizeId',
    method: 'get',
    params: data
  })
}

// 提交视频授权结算的申请
const SubmitVideoAuthorizationSettlement = function(data) {
  return request({
    url: 'celeb/VideoAuthorizationSettlement/SubmitVideoAuthorizationSettlement',
    method: 'post',
    data: data
  })
}

// 撤销 能不能撤销 根据 视频授权结算列表页 里返回的结果来确定
const RecallVideoAuthorizationSettlement = function(data) {
  return request({
    url: 'celeb/VideoAuthorizationSettlement/RecallVideoAuthorizationSettlement',
    method: 'post',
    data: data
  })
}

export default {
  GetSettlementInfoByAuthorizeId,
  SubmitVideoAuthorizationSettlement,
  RecallVideoAuthorizationSettlement

}

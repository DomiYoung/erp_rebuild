
import request from '@/utils/request'

//组员
const GetGroupPersonPageList = function (data) {
  return request({
    url: 'BcstChannel/GetGroupPersonPageList',
    method: 'get',
    params: data
  })
}
//店铺
const GetGroupShopPageList = function (data) {
  return request({
    url: 'BcstChannel/GetGroupShopPageList',
    method: 'get',
    params: data
  })
}
//品牌
const GetBcstBrandPageList = function (data) {
  return request({
    url: 'BcstTargetOutput/GetBcstBrandPageList',
    method: 'get',
    params: data
  })
}
//渠道
const GetBcstRealChannelPageList = function (data) {
  return request({
    url: 'BcstTargetOutput/GetBcstRealChannelPageList',
    method: 'get',
    params: data
  })
}
//红人
const GetBcstCelebrityPageList = function (data) {
  return request({
    url: 'BcstTargetOutput/GetBcstCelebrityPageList',
    method: 'get',
    params: data
  })
}
export default {
  GetGroupPersonPageList,
  GetGroupShopPageList,
  GetBcstBrandPageList,
  GetBcstRealChannelPageList,
  GetBcstCelebrityPageList
}
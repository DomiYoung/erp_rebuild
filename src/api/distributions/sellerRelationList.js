import request from '@/utils/request'

// 业务员关系列表查询
const GetBcstSalemanConfigList = function (data){
  return request({
    url: 'BcstFxSalemanConfig/GetBcstSalemanConfigList',
    method: 'get',
    params: data
  })
}
// 业务员关系明细
const GetBcstSalemanConfigDeatilList = function (data){
  return request({
    url: 'BcstFxSalemanConfig/GetBcstSalemanConfigDeatilList',
    method: 'get',
    params: data
  })
}
// 保存
const SaveBcstSalemanConfig = function (data){
  return request({
    url: 'BcstFxSalemanConfig/SaveBcstSalemanConfig',
    method: 'post',
    data: data
  })
}
// 转移
const TransferBcstSalemanConfig = function (data){
  return request({
    url: 'BcstFxSalemanConfig/TransferBcstSalemanConfig',
    method: 'post',
    data: data
  })
}
// 导入
const ImportBcstSalemanConfig = function (data){
  return request({
    url: 'BcstFxSalemanConfig/ImportBcstSalemanConfig',
    method: 'post',
    data: data
  })
}
// 业务员下拉列表
const GetBcstSalemanList = function (data){
  return request({
    url: 'BcstFxSalemanConfig/GetBcstSalemanList',
    method: 'get',
    params: data
  })
}
//店铺下拉列表
const GetBcstFxShopList = function (data){
  return request({
    url: 'BcstFxSalemanConfig/GetBcstFxShopList',
    method: 'get',
    params: data
  })
}
// 根据sku获取货品信息
const GetProductListBySku = function (data){
  return request({
    url: 'ManualOrderBlacklist/GetProductListBySku',
    method: 'get',
    params: data
  })
}
// 获取商品黑名单
const GetGoodsList = function (data){
  return request({
    url: 'ManualOrderBlacklist/GetGoodsList',
    method: 'get',
    params: data
  })
}
// 新增或修改黑名单
const CreateOrUpdateBlackList = function (data){
  return request({
    url: 'ManualOrderBlacklist/CreateOrUpdateBlackList',
    method: 'post',
    data: data
  })
}
//黑名单新增接口 
const CreateBlackList = function (data){
  return request({
    url: 'ManualOrderBlacklist/CreateBlackList',
    method: 'post',
    data: data
  })
}
export default{
  GetBcstSalemanConfigList,
  GetBcstSalemanConfigDeatilList,
  SaveBcstSalemanConfig,
  TransferBcstSalemanConfig,
  ImportBcstSalemanConfig,
  GetBcstSalemanList,
  GetBcstFxShopList,
  GetProductListBySku,
  GetGoodsList,
  CreateOrUpdateBlackList,
  CreateBlackList,
}
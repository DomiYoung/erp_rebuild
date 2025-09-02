/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-10-25 13:04:39
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-25 17:31:25
 */
import request from '@/utils/request'

// 红人列表
const GetCelebrityList = function(data) {
  return request({
    url: 'CelebPromote/GetCelebrityList',
    method: 'get',
    params: data
  })
}
// 根据品牌，推广id获取商品列表
const GetPromoteProduct = function(data) {
  return request({
    url: 'CelebPromote/GetPromoteProduct',
    method: 'get',
    params: data
  })
}
// 获取关联推广的列表
const GetCelebOtherPromote = function(data) {
  return request({
    url: 'CelebPromote/GetCelebOtherPromote',
    method: 'get',
    params: data
  })
}
// 获取品牌预算的接口
const GetBrandPromotionCost = function(data) {
  return request({
    url: 'CelebPromote/GetBrandPromotionCost',
    method: 'get',
    params: data
  })
}
// 新增编辑保存的接口
const PromoteEdit = function(data) {
  return request({
    url: 'CelebPromote/PromoteEdit',
    method: 'post',
    data: data
  })
}
// 编辑回显得数据
const GetPromoteEditData = function(data) {
  return request({
    url: 'CelebPromote/GetPromoteEditData',
    method: 'get',
    params: data
  })
}
// 方案名称的去重
const GetProjectHasSameName = function(data) {
  return request({
    url: 'CelebPromote/GetProjectHasSameName',
    method: 'get',
    params: data
  })
}
// 根据品牌获取方案list
const GetProductListByBrandCode = function(data) {
  return request({
    url: 'CelebPromote/GetProductListByBrandCode',
    method: 'get',
    params: data
  })
}

// 根据平台获取挂链类别
function GetPromoteLinkByCode(data) {
  return request({
    url: 'CelebPromote/GetPromoteLinkByCode',
    method: 'get',
    params: data
  })
}
// 获取合作方式和平台的选择关系
function GetSettleTypePlateformRelation(data) {
  return request({
    url: 'CelebPromote/GetSettleTypePlateformRelation',
    method: 'get',
    params: data
  })
}
// 获取品牌下拉列表
function GetCelebBrandInfo(data) {
  return request({
    url: 'CelebPromote/GetCelebBrandInfo',
    method: 'get',
    params: data
  })
}
// 设置价格隐藏/显示
const CelebWorkSetCostHidden = function(data) {
  return request({
    url: 'CelebPromote/CelebWorkSetCostHidden',
    method: 'post',
    data: data
  })
}
// 确认推广审批列表
const GetWillStartApproveWork = function(data) {
  return request({
    url: 'CelebPromote/GetWillStartApproveWork',
    method: 'get',
    params: data
  })
}
export default {
  GetCelebrityList,
  GetPromoteProduct,
  GetCelebOtherPromote,
  GetBrandPromotionCost,
  PromoteEdit,
  GetPromoteEditData,
  GetProjectHasSameName,
  GetProductListByBrandCode,
  GetPromoteLinkByCode,
  GetSettleTypePlateformRelation,
  GetCelebBrandInfo,
  CelebWorkSetCostHidden,
  GetWillStartApproveWork
}

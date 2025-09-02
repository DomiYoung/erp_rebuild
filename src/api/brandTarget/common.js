/*
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-15 16:35:04
 * @LastEditors: etong
 * @LastEditTime: 2020-12-28 15:48:15
 */
import request from '@/utils/request'

// 统计维度
const GetRealChannelList = function(data) {
  return request({
    url: 'BcstChannel/GetRealChannelList',
    method: 'get',
    params: data
  })
}

// 品牌
const GetBrandList = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetBrandList',
    method: 'get',
    params: data
  })
}

// 渠道下小组
const GetSalesForceGroupList = function(data) {
  return request({
    url: 'BcstTargetOutput/GetSalesForceGroupList',
    method: 'get',
    params: data
  })
}

// 获取渠道小组
const GetSalesGroupInfoList = function(data) {
  return request({
    url: 'BcstChannel/GetSalesGroupInfoList',
    method: 'get',
    params: data
  })
}

// 获取id渠道 店铺
const GetSalesUnitShopList = function(data) {
  return request({
    url: 'BcstChannel/GetSalesUnitShopList',
    method: 'get',
    params: data
  })
}

// 获取id渠道 组员
const GetSalesUnitPeopleList = function(data) {
  return request({
    url: 'BcstChannel/GetSalesUnitPeopleList',
    method: 'get',
    params: data
  })
}

// 查询前两年目标/实际销售额 GetGroupHistorySaleDetailList
const GetGroupHistorySaleDetailList = function(data) {
  return request({
    url: 'BcstTargetOutput/GetGroupHistorySaleDetailList',
    method: 'get',
    params: data
  })
}

// 品牌
const GetBcstBrandPageList = function(data) {
  return request({
    url: 'BcstTargetOutput/GetBcstBrandPageList',
    method: 'get',
    params: data
  })
}

// 渠道
const GetBcstRealChannelPageList = function(data) {
  return request({
    url: 'BcstTargetOutput/GetBcstRealChannelPageList',
    method: 'get',
    params: data
  })
}

// 达成统计详情渠道
const GetRealChanneForTargetOrActualList = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetRealChanneForTargetOrActualList',
    method: 'get',
    params: data
  })
}

// 达成统计详情红人
const GetCelebrityList = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetCelebrityList',
    method: 'get',
    params: data
  })
}

// 达成统计详情小组 店员
const GetBcstSalesUnit = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetBcstSalesUnit',
    method: 'get',
    params: data
  })
}

//   品牌渠道单元格
const GetBcstBrandChannelSalesCellDetailList = function(data) {
  return request({
    url: 'BcstTargetOutput/GetBcstBrandChannelSalesCellDetailList',
    method: 'post',
    data: data
  })
}

// 渠道下小组
const GetBcstCelebrityPageList = function(data) {
  return request({
    url: 'BcstTargetOutput/GetBcstCelebrityPageList',
    method: 'get',
    params: data
  })
}

//   红人单元格
const GetBcstCelebritySalesCellDetailList = function(data) {
  return request({
    url: 'BcstTargetOutput/GetBcstCelebritySalesCellDetailList',
    method: 'post',
    data: data
  })
}

// 获取品牌列表
const GetBcstBrandSalesStatistic = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetBcstBrandSalesStatistic',
    method: 'get',
    params: data
  })
}

// 品牌导出
const BcstBrandSalesStatisticExport = function(data) {
  return request({
    url: 'BcstSalesStatistic/BcstBrandSalesStatisticExport',
    method: 'get',
    params: data
  })
}

// 获取渠道列表
const GetBcstChannelSalesStatistic = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetBcstChannelSalesStatistic',
    method: 'get',
    params: data
  })
}

// 导出渠道列表
const BcstChannelSalesStatisticExport = function(data) {
  return request({
    url: 'BcstSalesStatistic/BcstChannelSalesStatisticExport',
    method: 'get',
    params: data
  })
}

// 小组达成统计
const GetBcstGroupSalesStatistic = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetBcstGroupSalesStatistic',
    method: 'get',
    params: data
  })
}

// 小组详情
const GetBcstSalesUnitSalesStatistic = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetBcstSalesUnitSalesStatistic',
    method: 'get',
    params: data
  })
}

// 小组导出
const BcstGroupSalesUnitSalesStatisticExport = function(data) {
  return request({
    url: 'BcstSalesStatistic/BcstGroupSalesUnitSalesStatisticExport',
    method: 'get',
    params: data
  })
}

// 删除接口
const DeleteBcstSalesTarget = function(data) {
  return request({
    url: 'BcstTargetOutput/DeleteBcstSalesTarget',
    method: 'post',
    data: data
  })
}

// 渠道详情导出
const BcstChannelSalesStatisticDetailExport = function(data) {
  return request({
    url: 'BcstSalesStatistic/BcstChannelSalesStatisticDetailExport',
    method: 'get',
    params: data
  })
}

// 品牌详情导出
const BcstBrandSalesStatisticDetailExport = function(data) {
  return request({
    url: 'BcstSalesStatistic/BcstBrandSalesStatisticDetailExport',
    method: 'get',
    params: data
  })
}

// 店铺/组员详情导出
const BcstSalesUnitSalesStatisticDetailExport = function(data) {
  return request({
    url: 'BcstSalesStatistic/BcstSalesUnitSalesStatisticDetailExport',
    method: 'get',
    params: data
  })
}

// 店铺/组员 同意驳回
const BCSTStatusChangeRequest = function(data) {
  return request({
    url: 'BcstTargetOutput/BCSTStatusChangeRequest',
    method: 'post',
    data: data
  })
}

const CreateBCSTWorkFlow = function(data) {
  return request({
    url: 'BcstTargetOutput/CreateBCSTWorkFlow',
    method: 'post',
    data: data
  })
}

const UpdateGroupTargetStatus = function(data) {
  return request({
    url: 'BcstTargetOutput/UpdateGroupTargetStatus',
    method: 'post',
    data: data
  })
}

// mcn 红人详情
const GetCelebritySalesStatistic = function(data) {
  return request({
    url: 'BcstSalesStatistic/GetCelebritySalesStatistic',
    method: 'get',
    params: data
  })
}

// mcn 红人导出详情
const BcstCelebritySalesStatisticExport = function(data) {
  return request({
    url: 'BcstSalesStatistic/BcstCelebritySalesStatisticExport',
    method: 'get',
    params: data
  })
}
// 渠道小组联动下拉列表
const GetGroupList = function(data) {
  return request({
    url: 'BcstChannel/GetGroupList',
    method: 'get',
    params: data
  })
}

// 品牌数据
const GetAPBrandLabel = function(data) {
  return request({
    url: 'celeb/APMarketingBoardCost/GetAPBrandLabel',
    method: 'get',
    params: data
  })
}

export default{
  BcstCelebritySalesStatisticExport,
  GetCelebritySalesStatistic,
  BcstChannelSalesStatisticDetailExport,
  BcstBrandSalesStatisticDetailExport,
  BcstSalesUnitSalesStatisticDetailExport,
  GetRealChannelList,
  GetBrandList,
  GetSalesGroupInfoList,
  GetSalesUnitShopList,
  GetSalesUnitPeopleList,
  GetSalesForceGroupList,
  GetBcstBrandPageList,
  GetBcstRealChannelPageList,
  GetBcstBrandChannelSalesCellDetailList,
  GetBcstCelebrityPageList,
  GetBcstCelebritySalesCellDetailList,
  GetGroupHistorySaleDetailList,
  GetBcstChannelSalesStatistic,
  GetBcstBrandSalesStatistic,
  BcstBrandSalesStatisticExport,
  BcstChannelSalesStatisticExport,
  GetBcstGroupSalesStatistic,
  BcstGroupSalesUnitSalesStatisticExport,
  GetBcstSalesUnitSalesStatistic,
  DeleteBcstSalesTarget,
  BCSTStatusChangeRequest,
  CreateBCSTWorkFlow,
  UpdateGroupTargetStatus,
  GetRealChanneForTargetOrActualList,
  GetCelebrityList,
  GetBcstSalesUnit,
  GetGroupList,
  GetAPBrandLabel
}

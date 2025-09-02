import request from '@/utils/request'
//查询列表
const GetBrandChannelSalesTargetCrList = function (data) {
  return request({
      url: 'BcstTargetOutput/GetBrandChannelSalesTargetCrList',
      method: 'get',
      params: data
  })
}
//申请人下拉列表
const GetTargetBrandApprovalUserList = function (data) {
  return request({
      url: 'BcstTargetOutput/GetTargetBrandApprovalUserList',
      method: 'get',
      params: data
  })
}
//保存目标
const SaveBcstSalesTarget = function (data) {
  return request({
      url: 'BcstTargetOutput/SaveBcstSalesTarget',
      method: 'post',
      data: data
  })
}
//新增品牌渠道目标行
const AddBcstBrandChannelSalesTarget = function (data) {
  return request({
      url: 'BcstTargetOutput/AddBcstBrandChannelSalesTarget',
      method: 'post',
      data: data
  })
}
//查询品牌渠道目标详情
const GetBcstBrandChannelSalesTargetDraftDetailList = function (data) {
  return request({
      url: 'BcstTargetOutput/GetBcstBrandChannelSalesTargetDraftDetailList',
      method: 'post',
      data: data
  })
}
//导入品牌目标
const ImportBcstBrandChannelSalesTarget = function (data) {
  return request({
      url: 'BcstTargetOutput/ImportBcstBrandChannelSalesTarget',
      method: 'post',
      data: data
  })
}
//导入红人目标
const ImportBcstCelebritySalesTarget = function (data) {
  return request({
      url: 'BcstTargetOutput/ImportBcstCelebritySalesTarget',
      method: 'post',
      data: data
  })
}
//导出品牌渠道目标
const ExportBcstBrandChannelDraftSalesTarget = function (data) {
  return request({
      url: 'BcstTargetOutput/ExportBcstBrandChannelDraftSalesTarget',
      method: 'post',
      data: data
  })
}
//导出红人目标
const ExportBcstCelebrityDraftSalesTarget = function (data) {
  return request({
      url: 'BcstTargetOutput/ExportBcstCelebrityDraftSalesTarget',
      method: 'post',
      data: data
  })
}
//新增红人目标行
const AddBcstCelebritySalesTarget = function (data) {
  return request({
      url: 'BcstTargetOutput/AddBcstCelebritySalesTarget',
      method: 'post',
      data: data
  })
}
//查询红人目标详情
const GetBcstCelebritySalesTargetDraftDetailList = function (data) {
  return request({
      url: 'BcstTargetOutput/GetBcstCelebritySalesTargetDraftDetailList',
      method: 'post',
      data: data
  })
}

// 是否是财务BP
const GetIsFinancialBP = function (data) {
  return request({
      url: 'BcstTargetOutput/GetIsFinancialBP',
      method: 'get',
      params: data
  })
}

export default{
  GetBrandChannelSalesTargetCrList,
  GetTargetBrandApprovalUserList,
  AddBcstCelebritySalesTarget,
  AddBcstBrandChannelSalesTarget,
  GetBcstBrandChannelSalesTargetDraftDetailList,
  ImportBcstBrandChannelSalesTarget,
  ExportBcstBrandChannelDraftSalesTarget,
  SaveBcstSalesTarget,
  GetBcstCelebritySalesTargetDraftDetailList,
  ImportBcstCelebritySalesTarget,
  ExportBcstCelebrityDraftSalesTarget,
  GetIsFinancialBP
}

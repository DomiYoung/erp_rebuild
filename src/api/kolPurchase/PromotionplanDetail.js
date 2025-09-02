
import request from '@/utils/request'

// 推广方案明细列表抬头显示
export function GetProjectInfo(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetProjectInfo',
    method: 'get',
    params: data
  })
}

// 获取方案下已使用的商品列表
export function GetPromoteUseProductList(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetPromoteUseProductList',
    method: 'get',
    params: data
  })
}

// 红人平台基本数据
export function GetCelebrityPlatformBaseInfo(data) {
  return request({
    url: 'celeb/KolPurchase/GetCelebrityPlatformBaseInfo',
    method: 'get',
    params: data
  })
}

// 获取推广记录详情选项卡
export function GetPromoteWorkRecordTabList(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetPromoteWorkRecordTabList',
    method: 'get',
    params: data
  })
}

// 获取推广商品列表
export function GetProjectProductList(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetProjectProductList',
    method: 'get',
    params: data
  })
}

// 获取合作形式树形结构
export function GetPromoteTypeTree(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetPromoteTypeTree',
    method: 'get',
    params: data
  })
}

// 详情接口
export function GetPromoteWorkRecordInfo(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetPromoteWorkRecordInfo',
    method: 'get',
    params: data
  })
}

// 删除
export function DeleteWorkRecord(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/DeleteWorkRecord',
    method: 'post',
    data
  })
}
// 供应商
export function GetProviderList(data) {
  return request({
    url: 'celeb/CelebPromoteServiceContentConfig/GetProviderList',
    method: 'get',
    params: data
  })
}

// 结算明细
export function GetWorkSettlementList(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetWorkSettlementList',
    method: 'get',
    isStringfy: true,
    params: data
  })
}

// 重新推送
export function ReSendOrderSrm(data) {
  return request({
    url: 'celeb/CelebPromoteWorkSettlement/ReSendOrderSrm',
    method: 'post',
    data
  })
}

// 获取变更编辑字段
export function GetEditFieldList(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetEditFieldList',
    method: 'get',
    params: data
  })
}

// 红人初选池详情接口
export function GetByCelebKolPickpoolId(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetByCelebKolPickpoolId',
    method: 'get',
    params: data
  })
}

// 红人初选池结算明细列表
export function GetWorkSettlementListByCelebKolPickpoolId(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/GetWorkSettlementListByCelebKolPickpoolId',
    method: 'get',
    params: data
  })
}

// 红人合作平台
export function GetCelebrityPlatformInfoList(data) {
  return request({
    url: 'celeb/KolPurchase/GetCelebrityPlatformInfoList',
    method: 'get',
    params: data
  })
}

// 获取推广方案概览信息
export function GetProjectOverviewInfo(data) {
  return request({
    url: 'celeb/CelebPromoteDashBoard/GetProjectOverviewInfo',
    method: 'get',
    params: data
  })
}

// 获取推广方案下拉列表（用于推广记录变更推广方案）
export function GetProjectPullDownListByWorkId(data) {
  return request({
    url: 'celeb/CelebPromoteProject/GetProjectPullDownListByWorkId',
    method: 'get',
    params: data
  })
}

// 方案快速变更 (Auth) post
export function ChangeProjectAndPublishTime(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/ChangeProjectAndPublishTime',
    method: 'post',
    data
  })
}

//选择并复制 (Auth)
export function SelectAndCopyWorkInfo(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/SelectAndCopyWorkInfo',
    method: 'get',
    params: data
  })
}

// 批量审批
export function BatchApproval(data) {
  return request({
    url: 'celeb/CelebPromoteWorkRecord/BatchApproval',
    method: 'post',
    data
  })
}

// 批量结算
export function ConfirmSettlementInfoList(data) {
  return request({
    url: 'celeb/KolPurchase/ConfirmSettlementInfoList',
    method: 'post',
    data
  })
}

//选择并复制 (Auth)
export function CheckDemandId(data) {
  return request({
    url: 'celeb/OceanengineStar/CheckDemandId',
    method: 'get',
    isStringfy: true,
    params: data
  })
}
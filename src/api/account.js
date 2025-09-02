// 我的账户

import request from '@/utils/request'

// 获取店铺列表POST
export function ReceiptsPaymentDetails(data) {
  return request({
    url: 'Agency/ReceiptsPaymentDetails',
    method: 'get',
    params: data
  })
}

// 导出收支明细
export function ExportReceiptsPayment(data) {
  return request({
    url: 'Agency/ExportReceiptsPayment',
    method: 'get',
    params: data
  })
}

// 代发账户一览
export function GetAccountListByCondition(data) {
  return request({
    url: 'Agency/GetAccountListByCondition',
    method: 'get',
    params: data
  })
}
// 代发账户合计
export function GetAccountListSubTotalByCondition(data) {
  return request({
    url: 'AgentDelivery/GetAccountListSubTotalByCondition',
    method: 'get',
    params: data
  })
}
// 获取单个账户明细
export function GetAccountDetail(data) {
  return request({
    url: 'Agency/GetAccountDetail',
    method: 'get',
    params: data
  })
}

//保存账户信息
export function SaveAccount(data) {
  return request({
    url: 'Agency/SaveAccount',
    method: 'post',
    data: data
  })
}

//获取账户充值记录
export function GetAccountHistoryForCharging(data) {
  return request({
    url: 'Agency/GetAccountHistoryForCharging',
    method: 'get',
    params: data
  })
}

//获取指定账号的充值账户
export function QueryAgencyPaymentAccount(data) {
  return request({
    url: 'Agency/QueryAgencyPaymentAccount',
    method: 'get',
    params: data
  })
}

//指定账户充值
export function AccountRechargeApply(data) {
  return request({
    url: 'Agency/AccountRechargeApply',
    method: 'post',
    data: data
  })
}

//账户授信
export function AccountCreditGrant(data) {
  return request({
    url: 'Agency/AccountCreditGrant',
    method: 'post',
    data: data
  })
}

// 获取合同信息

export function QueryAgencyContractList(data) {
  return request({
    url: 'Agency/QueryAgencyContractList',
    method: 'get',
    params: data
  })
}


// 保存
export function SaveAgencyContractFile(data) {
  return request({
    url: 'Agency/SaveAgencyContractFile',
    method: 'post',
    data: data
  })
}

// 代发账户导出
export function ExportAccountListByCondition(data) {
  return request({
    url: 'Agency/ExportAccountListByCondition',
    method: 'get',
    params: data
  })
}

// 代发账户导出
export function GetAgencyApplyChargingRequestList(data) {
  return request({
    url: 'Agency/GetAgencyApplyChargingRequestList',
    method: 'get',
    params: data
  })
}

// 获取代发公司信息
export function GetAgencyInfo(data) {
  return request({
    url: 'AgencyInfo/GetAgencyInfo',
    method: 'get',
    params: data
  })
}
// 保存
export function SaveAgencyInfo(data) {
  return request({
    url: 'AgencyInfo/SaveAgencyInfo',
    method: 'post',
    data: data
  })
}

// 查询未指定代发货结算价格商品
export function GetUnspecifiedGoodsList(data) {
  return request({
    url: 'Agency/GetUnspecifiedGoodsList',
    method: 'get',
    params: data
  })
}

// 指定价格
export function UpdateUnspecifiedGoods(data) {
  return request({
    url: 'Agency/UpdateUnspecifiedGoods',
    method: 'post',
    data: data
  })
}
// 获取公司/个人option
export function GetAgencyBelongCompany(data) {
  return request({
    url: 'Agency/GetAgencyBelongCompany',
    method: 'get',
    params: data
  })
}

// 导出账单
export function AgencyApplyChargingRequestListExport(data) {
  return request({
    url: 'Agency/AgencyApplyChargingRequestListExport',
    method: 'get',
    params: data
  })
}
//解析支付宝图片
export function CheckAliPayPhoto(data) {
  return request({
    url: 'Agency/CheckAliPayPhoto',
    method: 'post',
    data: data
  })
}
// 结算账户，修改冻结金额
export function UpdateFreezingAmount(data) {
  return request({
    url: 'Agency/UpdateFreezingAmount',
    method: 'post',
    data: data
  })
}
// 代发发布公告
export function GetSystemAnnouncementList(data){
  return request({
    url: 'Agency/GetSystemAnnouncementList',
    method: 'get',
    params: data
  })
}
// 保存公告
export function AddSystemAnnouncement(data){
  return request({
      url: 'Agency/AddSystemAnnouncement',
      method: 'post',
      data: data
  })
}
// 获取账户明细详情接口
export function GetAccountDetailDelivery(data){
  return request({
      url: 'AgentDelivery/GetAccountDetail',
      method: 'get',
      params: data
  })
}
// 查询合同
export function GetContractListByNo(data){
  return request({
      url: 'AgentDelivery/GetContractListByNo',
      method: 'get',
      params: data
  })
}
// 不续签
export function SetContractAccountLinkById(data){
  return request({
      url: 'AgentDelivery/SetContractAccountLinkById',
      method: 'post',
      data
  })
}
// 结算账户查询接口
export function GetAccountList(data){
  return request({
      url: 'AgentDelivery/GetAccountList',
      method: 'get',
      params:data
  })
}
// 保存，提交
export function UpdateAccountById(data){
  return request({
      url: 'AgentDelivery/UpdateAccountById',
      method: 'post',
      data
  })
}
// 获取详情接口
export function GetComparedDetail(data){
  return request({
      url: 'AgentDelivery/GetComparedDetail',
      method: 'get',
      params:data
  })
}
// 财务审核接口
export function FinancialAuditByAccountId(data){
  return request({
      url: 'AgentDelivery/FinancialAuditByAccountId',
      method: 'post',
      data
  })
}
// 停用接口
export function DeactivateAccount(data){
  return request({
      url: 'AgentDelivery/DeactivateAccount',
      method: 'post',
      data
  })
}
// 账户还款日临时延长申请提交申请
export function SubmitApplyTempDelayDate(data){
  return request({
      url: 'AgentDelivery/SubmitApplyTempDelayDate',
      method: 'post',
      data
  })
}
// 手动冻结金额确定
export function AddManuallyFreezeAmount(data){
  return request({
      url: 'AgentDelivery/AddManuallyFreezeAmount',
      method: 'post',
      data
  })
}
// 手动冻结金额记录
export function GetManuallyFreezeAmount(data){
  return request({
      url: 'AgentDelivery/GetManuallyFreezeAmount',
      method: 'get',
      params:data
  })
}
// 获取延长申请日志
export function GetApplyTempDelayDate(data){
  return request({
      url: 'AgentDelivery/GetApplyTempDelayDate',
      method: 'get',
      params:data
  })
}
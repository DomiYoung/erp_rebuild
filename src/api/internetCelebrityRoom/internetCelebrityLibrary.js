import request from '@/utils/request'

// 查询红人库列表
export function GetCelebrityLibraryList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityLibraryList',
    method: 'get',
    params: data
  })
}

// 红人明细
export function GetCelebrityLibraryInfo(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityLibraryInfo',
    method: 'get',
    params: data
  })
}

// 保存红人库列表
export function SaveCelebrityLibraryInfo(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityLibraryInfo',
    method: 'POST',
    data
  })
}

// 合并红人
export function MergeCelebrityLibraryInfo(data) {
  return request({
    url: 'CelebrityLibrary/MergeCelebrityLibraryInfo',
    method: 'POST',
    data
  })
}

// 移入黑名单
export function AddCelebrityBlackList(data) {
  return request({
    url: 'CelebrityLibrary/AddCelebrityBlackList',
    method: 'POST',
    data
  })
}

// 移出黑名单
export function RemoveCelebrityBlackList(data) {
  return request({
    url: 'CelebrityLibrary/RemoveCelebrityBlackList',
    method: 'POST',
    data
  })
}

// 查询红人个人收款信息列表
export function GetCelebrityReceivablesList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityReceivablesList',
    method: 'get',
    params: data
  })
}

// 查询红人个人收款信息明细
export function GetCelebrityReceivablesInfo(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityReceivablesInfo',
    method: 'get',
    params: data
  })
}

// 保存红人个人收款信息
export function SaveCelebrityReceivables(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityReceivables',
    method: 'POST',
    data
  })
}

// 获取变更收款人申请信息
export function GetReceivablesChangeRecord(data) {
  return request({
    url: 'CelebrityLibrary/GetReceivablesChangeRecord',
    method: 'get',
    params: data
  })
}

// 保存变更收款人申请信息
export function EditReceivablesChangeRecord(data) {
  return request({
    url: 'CelebrityLibrary/EditReceivablesChangeRecord',
    method: 'POST',
    data
  })
}
// 变更收款人申请记录列表
export function GetReceivablesChangeRecordList(data) {
  return request({
    url: 'CelebrityLibrary/GetReceivablesChangeRecordList',
    method: 'get',
    params: data
  })
}
// 获取红人结算配置
export function GetHrSettlementConfig(data) {
  return request({
    url: 'hr/AdSettlement/GetHrSettlementConfig',
    method: 'get',
    params: data
  })
}
// 获取红人商务下拉列表
export function GetHrDirectorList(data) {
  return request({
    url: 'hr/AdSettlement/GetHrDirectorList',
    method: 'get',
    params: data
  })
}
// 保存红人结算配置
export function SaveHrSettlementConfig(data) {
  return request({
    url: 'hr/AdSettlement/SaveHrSettlementConfig',
    method: 'POST',
    data
  })
}

// 查询红人联系人信息列表
export function GetCelebrityContactsList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityContactsList',
    method: 'get',
    params: data
  })
}
// 删除红人个人收款;
export function DeleteCelebrityReceivables(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityReceivables',
    method: 'POST',
    data
  })
}
// 设置默认收款;
export function SetDefaultReceivables(data) {
  return request({
    url: 'CelebrityLibrary/SetDefaultReceivables',
    method: 'POST',
    data
  })
}

// 标签下拉
export function GetAllInfoLabel(data) {
  return request({
    url: 'CelebrityLibrary/GetAllInfoLabel',
    method: 'get',
    params: data
  })
}

// 主页链接爬数据接口
export function SpiderCelebrityFans(data) {
  return request({
    url: 'CelebrityLibrary/SpiderCelebrityFans',
    method: 'get',
    params: data
  })
}

// 黑名单list
export function GetCelebrityBlackList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityBlackList',
    method: 'get',
    params: data
  })
}

// 红人删除
export function DeleteCelebrityLibraryInfo(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityLibraryInfo',
    method: 'post',
    data: data
  })
}

// 设置是否内部红人
export function SetIsInside(data) {
  return request({
    url: 'CelebrityLibrary/SetIsInside',
    method: 'post',
    data: data
  })
}

// 设置是否参与结算
export function SetIsAccount(data) {
  return request({
    url: 'CelebrityLibrary/SetIsAccount',
    method: 'post',
    data: data
  })
}

// 获取合同信息
export function GetCelebrityInfoContractList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityInfoContractList',
    method: 'get',
    params: data
  })
}

// 关联、修改合同信息
export function SetCelebrityInfoContract(data) {
  return request({
    url: 'CelebrityLibrary/SetCelebrityInfoContract',
    method: 'post',
    data
  })
}

// 删除关联合同
export function DeleteCelebrityInfoContract(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityInfoContract',
    method: 'post',
    data
  })
}

// 获取签约公司下拉列表数据
export function GetCelebCompanyList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebCompanyList',
    method: 'get',
    params: data
  })
}


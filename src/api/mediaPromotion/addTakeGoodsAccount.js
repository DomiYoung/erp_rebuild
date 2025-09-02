import request from '@/utils/request'
// 新增/修改 带货平台数据
const EditCeleb_Promote_DH_Account = function (data) {
  return request({
    url: 'CelebPromote/EditCeleb_Promote_DH_Account',
    method: 'post',
    data
  })
}

// 关联红人-带货平台
const AddCeleb_Promote_HR_DH = function (data) {
  return request({
    url: 'CelebPromote/AddCeleb_Promote_HR_DH',
    method: 'post',
    data
  })
}
// 带货平台账号查询
const GetCeleb_Promote_DH_AccountByAccount = function (data) {
  return request({
    url: 'CelebPromote/GetCeleb_Promote_DH_AccountByAccount',
    method: 'get',
    params: data
  })
}
// 带货平台数据查询
const GetCeleb_Promote_DH_Account = function (data) {
  return request({
    url: 'CelebPromote/GetCeleb_Promote_DH_Account',
    method: 'get',
    params: data
  })
}

// 取消关联红人-带货平台
const UnAddCeleb_Promote_HR_DH = function (data) {
  return request({
    url: 'CelebPromote/UnAddCeleb_Promote_HR_DH',
    method: 'post',
    data
  })
}

// 带货平台数据停用
const DisableCeleb_Promote_DH_Account = function (data) {
  return request({
    url: 'CelebPromote/DisableCeleb_Promote_DH_Account',
    method: 'post',
    data
  })
}

// 带货平台数据启用
const EnableCeleb_Promote_DH_Account = function (data) {
  return request({
    url: 'CelebPromote/EnableCeleb_Promote_DH_Account',
    method: 'post',
    data
  })
}
export default {
  EditCeleb_Promote_DH_Account,
  AddCeleb_Promote_HR_DH,
  GetCeleb_Promote_DH_AccountByAccount,
  GetCeleb_Promote_DH_Account,
  UnAddCeleb_Promote_HR_DH,
  DisableCeleb_Promote_DH_Account,
  EnableCeleb_Promote_DH_Account
}

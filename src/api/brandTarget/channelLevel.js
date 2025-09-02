import request from '@/utils/request'

//组长列表
const GetGroupOwnerList = function (data) {
  return request({
      url: 'BcstChannel/GetGroupOwnerList',
      method: 'get',
      params: data
  })
}
//组员列表
const GetSalesUnitPeopleList = function (data) {
  return request({
      url: 'BcstChannel/GetSalesUnitPeopleList',
      method: 'get',
      params: data
  })
}
//店铺列表
const GetSalesUnitShopList = function (data) {
  return request({
      url: 'BcstChannel/GetSalesUnitShopList',
      method: 'get',
      params: data
  })
}
//查询列表
const GetSalesGroupInfoList = function (data) {
  return request({
      url: 'BcstChannel/GetSalesGroupInfoList',
      method: 'get',
      params: data
  })
}
//验证小组名是否存在
const CheckGroupNameIsExist = function (data) {
  return request({
      url: 'BcstChannel/CheckGroupNameIsExist',
      method: 'post',
      data: data
  })
}
//检验组员/店铺是否在其他组
const GetExistUnitList = function (data) {
  return request({
      url: 'BcstChannel/GetExistUnitList',
      method: 'post',
      data: data
  })
}
//保存
const SaveSalesGroupInfo = function (data) {
  return request({
      url: 'BcstChannel/SaveSalesGroupInfo',
      method: 'post',
      data: data
  })
}
//删除
const DeleteGroupById = function (data) {
  return request({
      url: 'BcstChannel/DeleteGroupById',
      method: 'post',
      data: data
  })
}
//导出
const ExportSalesGroupInfoList = function (data) {
  return request({
      url: 'BcstChannel/ExportSalesGroupInfoList',
      method: 'get',
      params: data
  })
}
export default{
  GetSalesGroupInfoList,
  GetGroupOwnerList,
  GetSalesUnitPeopleList,
  GetSalesUnitShopList,
  CheckGroupNameIsExist,
  SaveSalesGroupInfo,
  DeleteGroupById,
  GetExistUnitList,
  ExportSalesGroupInfoList
}
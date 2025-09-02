import request from '@/utils/request'

// 1.获取虚拟仓库数据列表
const GetWarehouseFullList = function (data) {
  return request({
    url: 'Warehouse/GetWarehouseFullList',
    method: 'get',
    params: data
  })
}
// 保存虚拟仓信息
const SaveWarehouseInfo = function (data) {
  return request({
    url: 'Warehouse/SaveWarehouseInfo',
    method: 'post',
    data
  })
}
// 获取虚拟仓供货大仓
const GetWarehouseInfo = function (data) {
  return request({
    url: 'Warehouse/GetWarehouseInfo',
    method: 'get',
    params: data
  })
}
// 公司主体
const GetErpaOrganizationList = function (data) {
  return request({
    url: 'Purchase/GetErpaOrganizationList',
    method: 'get',
    params: data
  })
}
// 禁用、启用
const ChangedWarhouseStatus = function (data) {
  return request({
    url: 'Warehouse/ChangedWarhouseStatus',
    method: 'post',
    data
  })
}
export default {
  GetWarehouseFullList,
  GetWarehouseInfo,
  GetErpaOrganizationList,
  SaveWarehouseInfo,
  ChangedWarhouseStatus
}

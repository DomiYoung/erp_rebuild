// erp

import request from '@/utils/request'

// 获取店铺列表get
export function GetShopList(data) {
  return request({
    url: 'OakShop/GetShopList',
    method: 'get',
    params: data
  })
}
// 根据id获取店铺详情
export function GetShopInfoById(data) {
    return request({
      url: 'OakShop/GetShopInfoById',
      method: 'get',
      params: data
    })
  }

// 修改新增店铺信息
export function SaveShop(data) {
    return request({
      url: 'OakShop/SaveShop',
      method: 'post',
      data: data
    })
  }
// 获取物流
export function GetLogisticsByShopid(data) {
  return request({
    url: 'OakShop/GetLogisticsByShopid',
    method: 'get',
    params: data
  })
}
// 保存物流类别
export function UpdateShopLogisticsType(data) {
  return request({
    url: 'OakShop/UpdateShopLogisticsType',
    method: 'post',
    data: data
  })
}
// 查询仓库接口
export function GetWarehouseList(data) {
  return request({
    url: 'OakWarehouse/GetWarehouseList',
    method: 'get',
    params: data
  })
}
// 新增仓库
export function AddWarehouse(data) {
  return request({
    url: 'OakWarehouse/AddWarehouse',
    method: 'post',
    data: data
  })
}
// 供应商查询列表
export function GetProvider(data) {
  return request({
    url: 'OakProvider/GetProvider',
    method: 'get',
    params: data
  })
}
// 供应商新增编辑
export function AddProvider(data) {
  return request({
    url: 'OakProvider/AddProvider',
    method: 'post',
    data: data
  })
}
// 供应商删除
export function RemoveProvider(data) {
  return request({
    url: 'OakProvider/RemoveProvider',
    method: 'post',
    data: data
  })
}
// 获取品牌列表
export function GetBrand(data) {
  return request({
    url: 'OakGoods/GetBrand',
    method: 'get',
    params: data
  })
}

// 保存品牌
export function SaveBrand(data) {
  return request({
    url: 'OakGoods/SaveBrand',
    method: 'post',
    data: data
  })
}
// 品牌删除
export function RemoveBrand(data) {
  return request({
    url: 'OakGoods/RemoveBrand',
    method: 'post',
    data: data
  })
}
// 获取单品列表
export function GetProduct(data) {
  return request({
    url: 'OakGoods/GetProduct',
    method: 'get',
    params: data
  })
}

// 删除单品
export function RemoveProduct(data) {
  return request({
    url: 'OakGoods/RemoveProduct',
    method: 'post',
    data: data
  })
}

// 获取回收站列表
export function GetRecovery(data) {
  return request({
    url: 'OakGoods/GetRecovery',
    method: 'get',
    params: data
  })
}

// 恢复单品
export function RemoveRecovery(data) {
  return request({
    url: 'OakGoods/RemoveRecovery',
    method: 'post',
    data: data
  })
}

// 平台货品显示数据
export function GetGoodsSpec(data) {
  return request({
    url: 'OakGoods/GetGoodsSpec',
    method: 'get',
    params: data
  })
}
// 货品条码
export function GetBarcode(data) {
  return request({
    url: 'OakGoods/GetBarcode',
    method: 'get',
    params: data
  })
}
// 货品条码基本设置的新建，修改
export function SaveBarcode(data) {
  return request({
    url: 'OakGoods/SaveBarcode',
    method: 'post',
    data: data
  })
}
// 货品条码的删除数据
export function RemoveBarcode(data) {
  return request({
    url: 'OakGoods/RemoveBarcode',
    method: 'post',
    data: data
  })
}
// 出库仓根据商家编码显示
export function GetWarehouse(data) {
  return request({
    url: 'OakGoods/GetWarehouse',
    method: 'get',
    params: data
  })
}
// 出库物流根据商家编码显示
export function GetLogistics(data) {
  return request({
    url: 'OakGoods/GetLogistics',
    method: 'get',
    params: data
  })
}
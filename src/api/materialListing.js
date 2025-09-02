// 物料列表
import request from '@/utils/request'

// 物料列表
export function GetMaterialSkuList(data) {
  return request({
    url: 'MapleInfo/GetMaterialSkuList',
    method: 'get',
    params: data
  })
}

// 其他入库-新增-选择物料 物料列表
export function GetMaterialSkuCostPriceList(data) {
  return request({
    url: 'MapleInfo/GetMaterialSkuCostPriceList',
    method: 'get',
    params: data
  })
}

// 单位下拉
export function GetMapleUnitTblDrop(data) {
  return request({
    url: 'MapleInfo/GetMapleUnitTblDrop',
    method: 'get',
    params: data
  })
}

// 删除物料
export function DeleMaterialSku(data) {
  return request({
    url: 'MapleInfo/DeleMaterialSku',
    method: 'post',
    data
  })
}

// 查询旺店通sku
export function GetByWdtSpecNolist(data) {
  return request({
    url: 'MapleInfo/GetByWdtSpecNolist',
    method: 'get',
    params: data
  })
}

// 保存物料
export function SaveMaterialSku(data) {
  return request({
    url: 'MapleInfo/SaveMaterialSku',
    method: 'post',
    data
  })
}

// 导入物料
export function ImportMaterialSku(data) {
  return request({
    url: 'MapleInfo/ImportMaterialSku',
    method: 'post',
    data
  })
}

// 物料详情
export function GetMaterialInfo(data) {
  return request({
    url: 'MapleInfo/GetMaterialInfo',
    method: 'get',
    params: data
  })
}

// 所属公司
export function GetErpaOrgBaseList(data) {
  return request({
    url: 'ErpaOrganization/GetErpaOrgBaseList',
    method: 'get',
    params: data
  })
}

// 采购table
export function GetMapleProviderGoodsList(data) {
  return request({
    url: 'MapleInfo/GetMapleProviderGoodsList',
    method: 'get',
    params: data
  })
}

// 导出
export function ExportMapleProviderGoods(data) {
  return request({
    url: 'MapleInfo/ExportMapleProviderGoods',
    method: 'get',
    params: data
  })
}

// 修改采购table
export function SaveMapleProviderGoods(data) {
  return request({
    url: 'MapleInfo/SaveMapleProviderGoods',
    method: 'post',
    data
  })
}

// 删除采购table
export function DeleMapleProviderGoods(data) {
  return request({
    url: 'MapleInfo/DeleMapleProviderGoods',
    method: 'post',
    data
  })
}

// 仓库列表
export function GetWarehouseFullList(data) {
  return request({
    url: 'Warehouse/GetWarehouseFullList',
    method: 'get',
    params: data
  })
}

// 公司列表
export function GetErpaOrganizationList(data) {
  return request({
    url: 'ErpaOrganization/GetWarehouseFullList',
    method: 'get',
    params: data
  })
}

// 供应商下拉
export function GetOutProvider(data) {
  return request({
    url: 'ErpProvider/GetOutProvider',
    method: 'get',
    params: data
  })
}

// 库存列表
export function GetMaterialWarehouse(data) {
  return request({
    url: 'MapleStock/GetMaterialWarehouse',
    method: 'get',
    params: data
  })
}

// 单品销售预测商品弹框接口
export function GetGoodsList(data) {
  return request({
    url: 'Product/GetGoodsList',
    method: 'get',
    params: data
  })
}

// 导入 mrp 物料
export function ImportUpdateMrp(data) {
  return request({
    url: 'erp/ProductMaterialMrp/ImportUpdateMrp',
    method: 'post',
    data
  })
}


// 基础信息
import request from '@/utils/request'
// 获取工序
export function GetProcedure(data) {
  return request({
    url: 'MapleInfo/GetProcedure',
    method: 'get',
    params: data
  })
}
// 添加工序
export function AddProcedure(data) {
  return request({
    url: 'MapleInfo/AddProcedure',
    method: 'post',
    data: data
  })
}
//   删除工序
export function DeleteMaple_Procedure(data) {
  return request({
    url: 'MapleInfo/DeleteMaple_Procedure',
    method: 'post',
    data: data
  })
}
// 修改bom供应商
export function UpdateBomProvider(data) {
  return request({
    url: 'MapleInfo/UpdateBomProvider',
    method: 'post',
    data: data
  })
}

//   获取公司list
export function GetErpaOrgBaseList(data) {
  return request({
    url: 'ErpaOrganization/GetErpaOrgBaseList',
    method: 'get',
    params: data
  })
}

//   获取仓库table list
export function GetWarehouseFullList(data) {
  return request({
    url: 'Warehouse/GetWarehouseFullList',
    method: 'get',
    params: data
  })
}

// 公司table list
export function GetErpaOrganizationList(data) {
  return request({
    url: 'ErpaOrganization/GetErpaOrganizationList',
    method: 'get',
    params: data
  })
}

//   获取BOMlist
export function GetBom(data) {
  return request({
    url: 'MapleInfo/GetBom',
    method: 'get',
    params: data
  })
}

// 根据生产单Id数组 查询生产单信息
export function GetBOMByProductionOrder(data) {
  return request({
    url: 'ProductionOrder/GetBOMByProductionOrder',
    method: 'post',
    data: data
  })
}

// 传递委外单Id数组，获取委外单的信息
export function GetMapleOutsourceByOutsourceIdArray(data) {
  return request({
    url: 'OutsourceOrder/GetMapleOutsourceByOutsourceIdArray',
    method: 'post',
    data: data
  })
}

// 传递委外单Id数组，获取商品
export function GetBomWithoutPaginated(data) {
  return request({
    url: 'MapleInfo/GetBomWithoutPaginated',
    method: 'get',
    params: data
  })
}

//   新增bom
export function AddBom(data) {
  return request({
    url: 'MapleInfo/AddBom',
    method: 'post',
    data: data
  })
}
//   刪除bom
export function DeleteBom(data) {
  return request({
    url: 'MapleInfo/DeleteBom',
    method: 'post',
    data: data
  })
}
//   获取
export function GetOutProvider(data) {
  return request({
    url: 'ErpProvider/GetOutProvider',
    method: 'get',
    params: data
  })
}
// 操作BOM数据
export function OperationBom(data) {
  return request({
    url: 'MapleInfo/OperationBom',
    method: 'post',
    data: data
  })
}
// 获取工作中心
export function GetWorkCenter(data) {
  return request({
    url: 'MapleInfo/GetWorkCenter',
    method: 'get',
    params: data
  })
}

// 新增/编辑工作中心
export function AddWorkCenter(data) {
  return request({
    url: 'MapleInfo/AddWorkCenter',
    method: 'post',
    data: data
  })
}
// 删除工作中心
export function DeleteWorkCenter(data) {
  return request({
    url: 'MapleInfo/DeleteWorkCenter',
    method: 'post',
    data: data
  })
}
// 获取工序效率
export function GetProcedureEfficiency(data) {
  return request({
    url: 'MapleInfo/GetProcedureEfficiency',
    method: 'get',
    params: data
  })
}

// 新增/编辑工序效率
export function AddProcedureEfficiency(data) {
  return request({
    url: 'MapleInfo/AddProcedureEfficiency',
    method: 'post',
    data: data
  })
}
// 删除工序效率
export function DeleteProcedureEfficiency(data) {
  return request({
    url: 'MapleInfo/DeleteProcedureEfficiency',
    method: 'post',
    data: data
  })
}

// 查询产品
export function GetMaterialSkuDrop(data) {
  return request({
    url: 'MapleInfo/GetMaterialSkuDrop',
    method: 'get',
    params: data
  })
}

// 导入工序效率
export function ImportProcedureEfficiency(data) {
  return request({
    url: 'MapleInfo/ImportProcedureEfficiency',
    method: 'post',
    data: data
  })
}
// 查询BOM 明细
export function GetBomDetail(data) {
  return request({
    url: 'MapleInfo/GetBomDetail',
    method: 'get',
    params: data
  })
}

// 保存仓库
export function UpdateWarehouseInfo(data) {
  return request({
    url: 'Warehouse/UpdateWarehouseInfo',
    method: 'post',
    data: data
  })
}
// 查询BOM 明细
export function GetProcedureDrop(data) {
  return request({
    url: 'MapleInfo/GetProcedureDrop',
    method: 'get',
    params: data
  })
}
// 导入bom
export function ImportBomDetail(data) {
  return request({
    url: 'MapleInfo/ImportBomDetail',
    method: 'post',
    data: data
  })
}
// 根据产品 产品bom 工序 工作中心查工序效率价格
export function GetProcedureEfficiencyByFourCondition(data) {
  return request({
    url: 'MapleInfo/GetProcedureEfficiencyByFourCondition',
    method: 'get',
    params: data
  })
}

// 商品列表
export function GetProductList(data) {
  return request({
    url: 'MapleInfo/GetProductList',
    method: 'get',
    params: data
  })
}

// bom导出
export function ExportBom(data) {
  return request({
    url: 'MapleInfo/ExportBom',
    method: 'get',
    params: data
  })
}

// bom提交审核
export function SubmitAudit(data) {
  return request({
    url: 'MapleInfo/SubmitAudit',
    method: 'post',
    data
  })
}

// bom保存并提交审核
export function SaveSubmitAuditBom(data) {
  return request({
    url: 'MapleInfo/SaveSubmitAuditBom',
    method: 'post',
    data
  })
}

// bom作废
export function CanBomState(data) {
  return request({
    url: 'MapleInfo/CanBomState',
    method: 'post',
    data
  })
}

// bom撤回申请
export function DraftBomState(data) {
  return request({
    url: 'MapleInfo/DraftBomState',
    method: 'post',
    data
  })
}

// bom审核
export function AuditBomState(data) {
  return request({
    url: 'MapleInfo/AuditBomState',
    method: 'post',
    data
  })
}

// bom反审核
export function TheAuditBomState(data) {
  return request({
    url: 'MapleInfo/TheAuditBomState',
    method: 'post',
    data
  })
}

// bom驳回审核
export function RejectAuditBomState(data) {
  return request({
    url: 'MapleInfo/RejectAuditBomState',
    method: 'post',
    data
  })
}

// 物料批量修改
export function BatchProcessingMaterialSku(data) {
  return request({
    url: 'MapleInfo/BatchProcessingMaterialSku',
    method: 'post',
    data
  })
}

// 全成分详情
export function GetBomInciList(data) {
  return request({
    url: 'MapleInfo/GetBomInciList',
    method: 'get',
    params: data
  })
}

// 全成分保存
export function BomInciSave(data) {
  return request({
    url: 'MapleInfo/GetBomInciList',
    method: 'post',
    data
  })
}

// 全成分保存并导出
export function SaveExportBomInci(data) {
  return request({
    url: 'MapleInfo/SaveExportBomInci',
    method: 'post',
    data
  })
}

// 一级分类查询
export function GetStair(data) {
  return request({
    url: 'Product/GetStair',
    method: 'get',
    params: data
  })
}

// 二级分类查询
export function GetSecond(data) {
  return request({
    url: 'Product/GetSecond',
    method: 'get',
    params: data
  })
}

// 获取采购单明细sku
export function GetPurchaseOrderDetailByPurchaseIdArray(data) {
  return request({
    url: 'Purchase/GetPurchaseOrderDetailByPurchaseIdArray',
    method: 'post',
    data
  })
}

// 采购申请单sku保存
export function GetCgPlanneOrderDetailByIdList(data) {
  return request({
    url: 'erp/PlannedOrder/GetCgPlanneOrderDetailByIdList',
    method: 'get',
    params: data
  })
}

// 获取委外加工商列表
export function GetManufacureProviders(data) {
  return request({
    url: 'maple/MapleProvider/GetManufacureProviders',
    method: 'get',
    params: data
  })
}


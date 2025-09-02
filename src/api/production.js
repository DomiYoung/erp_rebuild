// 生产管理
import request from '@/utils/request'

// 生产订单列表
export function GetMapleProductionList(data) {
  return request({
    url: 'ProductionOrder/GetMapleProductionList',
    method: 'get',
    params: data
  })
}

// 根据bom查询加工商
export function GetProviderByBomId(data) {
  return request({
    url: 'ProductionOrder/GetProviderByBomId',
    method: 'get',
    params: data
  })
}

// 根据加工商返回仓库
export function GetProviderWarehouse(data) {
  return request({
    url: 'ProductionOrder/GetProviderWarehouse',
    method: 'get',
    params: data
  })
}
// 根据bomid 获取工序和原料
export function GetBomDetailTurnProduction(data) {
  return request({
    url: 'ProductionOrder/GetBomOrProviderDetailTurnProduction',
    method: 'get',
    params: data
  })
}
// 保存
export function SaveMapleProduction(data) {
  return request({
    url: 'ProductionOrder/SaveMapleProduction',
    method: 'post',
    data: data
  })
}
// 根据id获取生产订单详情
export function GetMapleProductionById(data) {
  return request({
    url: 'ProductionOrder/GetMapleProductionById',
    method: 'get',
    params: data
  })
}
// 更新状态
export function UpdateStateMapleProduction(data) {
  return request({
    url: 'ProductionOrder/UpdateStateMapleProduction',
    method: 'post',
    data: data
  })
}
// 更新状态
export function SaveAuditProduction(data) {
  return request({
    url: 'ProductionOrder/SaveAuditProduction',
    method: 'post',
    data: data
  })
}

// 生产进度list
export function GetProductionSchedulePage(data) {
  return request({
    url: 'ProductionOrder/GetProductionSchedulePage',
    method: 'get',
    params: data
  })
}
// 审核
export function ProductionAudit(data) {
  return request({
    url: 'ProductionOrder/ProductionAudit',
    method: 'post',
    data: data
  })
}
// 申请反审核
export function ProductionReverseAudit(data) {
  return request({
    url: 'ProductionOrder/ProductionReverseAudit',
    method: 'post',
    data: data
  })
}
// 作废
export function ProductionCancel(data) {
  return request({
    url: 'ProductionOrder/ProductionCancel',
    method: 'post',
    data: data
  })
}
// 占用物料
export function ProductionMaterialTake(data) {
  return request({
    url: 'ProductionOrder/ProductionMaterialTake',
    method: 'post',
    data: data
  })
}
// 释放占用物料
export function ProductionReleaseMaterialTake(data) {
  return request({
    url: 'ProductionOrder/ProductionReleaseMaterialTake',
    method: 'post',
    data: data
  })
}
// 生产终止
export function ProductionOrderCancel(data) {
  return request({
    url: 'ProductionOrder/ProductionOrderCancel',
    method: 'post',
    data: data
  })
}

// 获取当前库存及可生产数
export function GetMaterialAvaiableProduction(data) {
  return request({
    url: 'ProductionOrder/GetMaterialAvaiableProduction',
    method: 'get',
    params: data
  })
}
// 生产完成
export function ProductionOrderFinish(data) {
  return request({
    url: 'ProductionOrder/ProductionOrderFinish',
    method: 'post',
    data: data
  })
}

// 获取生产计划
export function GetMaterialPreProductionPlan(data) {
  return request({
    url: 'ProductionOrder/GetMaterialPreProductionPlan',
    method: 'get',
    params: data
  })
}

// 复制
export function CopyStateMapleProduction(data) {
  return request({
    url: 'ProductionOrder/CopyStateMapleProduction',
    method: 'get',
    params: data
  })
}

// 生产分析-选择生产单
export function GetMapleProductionAuditList(data) {
  return request({
    url: 'ProductionOrder/GetMapleProductionAuditList',
    method: 'get',
    params: data
  })
}

// 生产分析-选择委外单
export function GetMapleOutsourceAuditList(data) {
  return request({
    url: 'OutsourceOrder/GetMapleOutsourceAuditList',
    method: 'get',
    params: data
  })
}

// 生产用料分析
export function MaterialAnalysisOfProductionOrder(data) {
  return request({
    url: 'ProductionOrder/MaterialAnalysisOfProductionOrder',
    method: 'get',
    params: data
  })
}

// 生产分析
export function ProductionAnalysis(data) {
  return request({
    url: 'ProductionOrder/ProductionAnalysis',
    method: 'post',
    data: data
  })
}

// 打印领料单
export function PrintMaterialRequirements(data) {
  return request({
    url: 'ProductionOrder/PrintMaterialRequirements',
    method: 'get',
    params: data
  })
}

// 打印领料单-计算
export function PrintMaterialRequirementsDetail(data) {
  return request({
    url: 'ProductionOrder/PrintMaterialRequirementsDetail',
    method: 'get',
    params: data
  })
}

// GetBomProviderWarehouseList
export function GetBomProviderWarehouseList(data) {
  return request({
    url: 'ProductionOrder/GetBomProviderWarehouseList',
    method: 'get',
    params: data
  })
}

// 生产订单-修改时间
export function AmendDateProduction(data) {
  return request({
    url: 'ProductionOrder/AmendDateProduction',
    method: 'post',
    data
  })
}

// 获取生产单成本列表
export function GetProductionOrderPageList(data) {
  return request({
    url: 'ProductionOrder/GetProductionOrderPageList',
    method: 'get',
    params: data
  })
}

// 导出生产单成本列表
export function ExportProductionOrder(data) {
  return request({
    url: 'ProductionOrder/ExportProductionOrder',
    method: 'get',
    params: data
  })
}

// 导出生产单
export function ExportMapleProduction(data) {
  return request({
    url: 'ProductionOrder/ExportMapleProduction',
    method: 'get',
    params: data
  })
}
// 查询生产进度物料不足的详细
export function GetProductionMaterialsLack(data) {
  return request({
    url: 'ProductionOrder/GetProductionMaterialsLack',
    method: 'get',
    params: data
  })
}
// 给生产单指令单号
export function UpdiProductionInstruction(data) {
  return request({
    url: 'ProductionOrder/UpdiProductionInstruction',
    method: 'post',
    data
  })
}

// 生产单修改备注 工序
export function UpdateRemarkMapleProduction(data) {
  return request({
    url: 'ProductionOrder/UpdateRemarkMapleProduction',
    method: 'post',
    data
  })
}

// 分析预测结果
export function PredictBySku(data) {
  return request({
    url: 'erp/SalePredict/PredictBySku',
    method: 'post',
    data
  })
}


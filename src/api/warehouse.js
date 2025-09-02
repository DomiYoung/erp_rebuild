//
// 独立仓接口

import request from '@/utils/request'

// 获取店铺列表POST /api/IndependentWarehouse/GetDfShopList
export function GetDfShopList(data) {
  return request({
    url: 'IndependentWarehouse/GetDfShopList',
    method: 'get',
    params: data
  })
}
// 获取仓库列表POST
export function GetBigWareHourseList(data) {
  return request({
    url: 'IndependentWarehouse/GetBigWareHourseList',
    method: 'get',
    params: data
  })
}
// 获取仓库列表POST
export function GetBigWareHourseProduct(data) {
  return request({
    url: 'IndependentWarehouse/GetBigWareHourseProduct',
    method: 'get',
    params: data
  })
}
// 生成调拨申请
export function SaveApplyList(data) {
  return request({
    url: 'IndependentWarehouse/SaveApplyList',
    method: 'post',
    data: data
  })
}
// 选品
export function AddChoiceGoods(data) {
  return request({
    url: 'IndependentWarehouse/AddChoiceGoods',
    method: 'post',
    data: data
  })
}
// 获取调拨单列表
export function QueryApplyList(data) {
  return request({
    url: 'IndependentWarehouse/QueryApplyList',
    method: 'get',
    params: data
  })
}

// 申请明细
export function QueryApplyDetail(data) {
  return request({
    url: 'IndependentWarehouse/QueryApplyDetail',
    method: 'get',
    params: data
  })
}

// 审批调拨申请
export function ApprovalApply(data) {
  return request({
    url: 'IndependentWarehouse/ApprovalApply',
    method: 'post',
    data: data
  })
}

// 驳回申请
export function RejectApply(data) {
  return request({
    url: 'IndependentWarehouse/RejectApply',
    method: 'post',
    data: data
  })
}

// 取消申请
export function CancelApply(data) {
  return request({
    url: 'IndependentWarehouse/CancelApply',
    method: 'post',
    data: data
  })
}

// 仓库库存
export function GetAgencyAccountList(data) {
  return request({
    url: 'IndependentWarehouse/GetAgencyAccountList',
    method: 'get',
    params: data
  })
}

// 仓库库存
export function GetVirtualWarehouseStocknumList(data) {
  return request({
    url: 'IndependentWarehouse/GetVirtualWarehouseStocknumList',
    method: 'get',
    params: data
  })
}
// 手动调拨
export function GenerateIntelligentAllocation(data) {
  return request({
    url: 'IndependentWarehouse/GenerateIntelligentAllocation',
    method: 'post',
    data: data
  })
}
// 智能调拨列表
export function QueryIndependentWarehouseConfig(data) {
  return request({
    url: 'IndependentWarehouse/QueryIndependentWarehouseConfig',
    method: 'get',
    params: data
  })
}
// 修改智能调拨商品
export function SetIndependentWarehouseGoodsConfig(data) {
  return request({
    url: 'IndependentWarehouse/SetIndependentWarehouseGoodsConfig',
    method: 'post',
    data: data
  })
}

// 获取垫付费用列表
export function QueryExpenseRecord(data) {
  return request({
    url: 'IndependentWarehouse/QueryExpenseRecord',
    method: 'get',
    params: data
  })
}

// 获取垫付费用类型列表
export function QueryAdvancedExpenseType(data) {
  return request({
    url: 'IndependentWarehouse/QueryAdvancedExpenseType',
    method: 'get',
    params: data
  })
}

// 新增垫付费用
export function AddExpenseRecord(data) {
  return request({
    url: 'IndependentWarehouse/AddExpenseRecord',
    method: 'post',
    data: data
  })
}

// 删除垫付费用
export function DeleteExpenseRecord(data) {
  return request({
    url: 'IndependentWarehouse/DeleteExpenseRecord',
    method: 'post',
    data: data
  })
}
// 修改垫付费用
export function UpdateExpenseRecord(data) {
  return request({
    url: 'IndependentWarehouse/UpdateExpenseRecord',
    method: 'post',
    data: data
  })
}
// 审批垫付费用
export function ApprovalExpenseRecord(data) {
  return request({
    url: 'IndependentWarehouse/ApprovalExpenseRecord',
    method: 'post',
    data: data
  })
}

// 冲销
export function WriteOffExpenseRecord(data) {
  return request({
    url: 'IndependentWarehouse/WriteOffExpenseRecord',
    method: 'post',
    data: data
  })
}

// 选品列表
export function QueryChoiceGoods(data) {
  return request({
    url: 'IndependentWarehouse/QueryChoiceGoods',
    method: 'get',
    params: data
  })
}
// 删除选品
export function DeleteChoiceGoods(data) {
  return request({
    url: 'IndependentWarehouse/DeleteChoiceGoods',
    method: 'post',
    data: data
  })
}
// 获取未上架商品列表
export function QueryIndependentNotShelvesGoods(data) {
  return request({
    url: 'IndependentWarehouse/QueryIndependentNotShelvesGoods',
    method: 'get',
    params: data
  })
}
// 导出大仓货品
export function ExportBigWareHourseProduct(data) {
  return request({
    url: 'IndependentWarehouseNew/ExportBigWareHourseProduct',
    method: 'get',
    params: data
  })
}
// 导出独立仓货品
export function ExportVirtualWarehouseStocknumList(data) {
  return request({
    url: 'IndependentWarehouseNew/ExportVirtualWarehouseStocknumList',
    method: 'get',
    params: data
  })
}
// 查询大仓调拨申请列表
export function QueryInternalApplyList(data) {
  return request({
    url: 'IndependentWarehouse/QueryInternalApplyList',
    method: 'get',
    params: data
  })
}
// 查询申请详情
export function QueryInternalApplyDetail(data) {
  return request({
    url: 'IndependentWarehouse/QueryInternalApplyDetail',
    method: 'get',
    params: data
  })
}
// 内部调拨审批通过

export function ApprovalInternalAllocateApply(data) {
  return request({
    url: 'IndependentWarehouse/ApprovalInternalAllocateApply',
    method: 'post',
    data: data
  })
}
// 内部调拨审批驳回
export function RejectInternalAllocateApply(data) {
  return request({
    url: 'IndependentWarehouse/RejectInternalAllocateApply',
    method: 'post',
    data: data
  })
}
// 自动调拨beta
export function GenerateIntelligentAllocationBeta(data) {
  return request({
    url: 'IndependentWarehouse/GenerateIntelligentAllocationBeta',
    method: 'post',
    data: data
  })
}
// 智能反向调拨
export function GenerateIntelligentReturnBigWarehouseAllocation(data) {
  return request({
    url: 'IndependentWarehouse/GenerateIntelligentReturnBigWarehouseAllocation',
    method: 'post',
    data: data
  })
}
// 独立仓到大仓调拨申请
export function SaveBigWarehouseAllocateApply(data) {
  return request({
    url: 'IndependentWarehouse/SaveBigWarehouseAllocateApply',
    method: 'post',
    data: data
  })
}
// 独立仓生成调回申请新
export function GenerateAllocateReturnApply(data) {
  return request({
    url: 'IndependentWarehouseNew/GenerateAllocateReturnApply',
    method: 'post',
    data: data
  })
}
// 查看申请单列表的商品列表
export function QueryApplyGoodsList(data) {
  return request({
    url: 'IndependentWarehouse/QueryApplyGoodsList',
    method: 'get',
    params: data
  })
}
// 生成请购单
export function SavePurchaseRequestnApply(data) {
  return request({
    url: 'IndependentWarehouse/SavePurchaseRequestnApply',
    method: 'post',
    data: data
  })
}
// 独立仓库存停用商品
export function StopVirtualWarehouseProduct(data) {
  return request({
    url: 'IndependentWarehouse/StopVirtualWarehouseProduct',
    method: 'post',
    data: data
  })
}

// 获取请购单列表
export function QueryPurchaseRequestList(data) {
  return request({
    url: 'IndependentWarehouse/QueryPurchaseRequestList',
    method: 'get',
    params: data
  })
}
// 请购单详情
export function QueryPurchaseRequestApplyDetail(data) {
  return request({
    url: 'IndependentWarehouse/QueryPurchaseRequestApplyDetail',
    method: 'get',
    params: data
  })
}
// 请购单详情
export function GetAbnormalPriceList(data) {
  return request({
    url: 'DFBusiness/GetAbnormalPriceList',
    method: 'get',
    params: data
  })
}
// 获取独立仓列表

export function GetUserIndependentWarehouse(data) {
  return request({
    url: 'IndependentWarehouseNew/GetUserIndependentWarehouse',
    method: 'get',
    params: data
  })
}
// 获取独立仓列表

export function GetVirtualWarehouseStocknumList1(data) {
  return request({
    url: 'IndependentWarehouseNew/GetVirtualWarehouseStocknumList',
    method: 'get',
    params: data
  })
}

// 新加 // 生成调拨申请
export function GenerateAllocateApply(data) {
  return request({
    url: 'IndependentWarehouseNew/GenerateAllocateApply',
    method: 'post',
    data: data
  })
}

// 调拨申请列表
export function QueryAllocateApplyList(data) {
  return request({
    url: 'IndependentWarehouseNew/QueryAllocateApplyList',
    method: 'get',
    params: data
  })
}
// 表格商品列表
export function QueryApplyGoodsListNew(data) {
  return request({
    url: 'IndependentWarehouseNew/QueryApplyGoodsList',
    method: 'get',
    params: data
  })
}
// 新加明细接口
export function QueryApplyDetailNew(data) {
  return request({
    url: 'IndependentWarehouseNew/QueryApplyDetail',
    method: 'get',
    params: data
  })
}
// 调拨审批
export function ApprovalApplyNew(data) {
  return request({
    url: 'IndependentWarehouseNew/ApprovalApply',
    method: 'post',
    data: data
  })
}

// 调拨配置页面
// 查询列表
export function QueryAllocateNumConfig(data) {
  return request({
    url: 'IndependentWarehouseNew/QueryAllocateNumConfig',
    method: 'get',
    params: data
  })
}
// 修改调拨销量配置
export function EditAllocateNumConfig(data) {
  return request({
    url: 'IndependentWarehouseNew/EditAllocateNumConfig',
    method: 'post',
    data: data
  })
}
// 修改N天得销量配置
export function EditWarehouseAllocateNumConfig(data) {
  return request({
    url: 'IndependentWarehouseNew/EditWarehouseAllocateNumConfig',
    method: 'post',
    data: data
  })
}
// 关联店铺确定按钮
export function EditAllocateWarehouseCorrespondShop(data) {
  return request({
    url: 'IndependentWarehouseNew/EditAllocateWarehouseCorrespondShop',
    method: 'post',
    data: data
  })
}
// 查询调拨仓库列表
export function QueryAllocateWarehouseList(data) {
  return request({
    url: 'IndependentWarehouseNew/QueryAllocateWarehouseList',
    method: 'get',
    params: data
  })
}

// 独立仓商品配置列表
export function QueryIndependentWarehouseConfigNew(data) {
  return request({
    url: 'IndependentWarehouseNew/QueryIndependentWarehouseConfig',
    method: 'get',
    params: data
  })
}
// 大仓货品店铺下拉列表值
export function GetDfShopAndCshopList(data) {
  return request({
    url: 'IndependentWarehouseNew/GetDfShopAndCshopList',
    method: 'get',
    params: data
  })
}

// 大仓货品表格list
export function GetBigWareHourseProductNew(data) {
  return request({
    url: 'IndependentWarehouseNew/GetBigWareHourseProduct',
    method: 'get',
    params: data
  })
}

// 新修改调拨申请
export function SaveAllocateApply(data) {
  return request({
    url: 'IndependentWarehouseNew/SaveAllocateApply',
    method: 'post',
    data: data
  })
}

// 调拨申请导出接口
export function ExportAllocateApplyList(data) {
  return request({
    url: 'IndependentWarehouseNew/ExportAllocateApplyList',
    method: 'get',
    params: data
  })
}

// 生成供应商调拨单
export function ManualGenerateAllocateApply(data) {
  return request({
    url: 'IndependentWarehouseNew/ManualGenerateAllocateApply',
    method: 'post',
    data: data
  })
}

// 源仓库列表
export function GetSourceWarehouseList(data) {
  return request({
    url: 'IndependentWarehouseNew/GetSourceWarehouseList',
    method: 'get',
    params: data
  })
}
// 目标仓库列表
export function GetTargetWarehouseList(data) {
  return request({
    url: 'IndependentWarehouseNew/GetTargetWarehouseList',
    method: 'get',
    params: data
  })
}
// 导入供应商
export function ImportAllocatedData(data) {
  return request({
    url: 'IndependentWarehouseNew/ImportAllocatedData',
    method: 'post',
    data: data
  })
}
// 查询商品数量来源仓库
export function QueryGoodsNumSourceWarehouse(data) {
  return request({
    url: 'IndependentWarehouseNew/QueryGoodsNumSourceWarehouse',
    method: 'get',
    params: data
  })
}

// 销售详情
export function GetSalesDetailsByCondition(data) {
  return request({
    url: 'Agency/GetSalesDetailsByCondition',
    method: 'get',
    params: data
  })
}
// 合同管理列表
export function GetContractTemplateList(data) {
  return request({
    url: 'ElectronicContract/GetContractTemplateList',
    method: 'get',
    params: data
  })
}
// 合同预览
export function CreateExampleContract(data) {
  return request({
    url: 'ElectronicContract/CreateExampleContract',
    method: 'post',
    data: data
  })
}
// 新增编辑合同
export function SaveContractTemplate(data) {
  return request({
    url: 'ElectronicContract/SaveContractTemplate',
    method: 'post',
    data: data
  })
}
// 设置合同模板无效
export function UpdateTemplateStatus(data) {
  return request({
    url: 'ElectronicContract/UpdateTemplateStatus',
    method: 'post',
    data: data
  })
}
// 代发客户列表
export function GetAgencyCustApplyList(data) {
  return request({
    url: 'AgencyInfo/GetAgencyCustApplyList',
    method: 'get',
    params: data
  })
}
// 导出
export function ExportAgencyCust(data) {
  return request({
    url: 'AgencyInfo/ExportAgencyCust',
    method: 'get',
    params: data
  })
}
// 审核AuditAgencyCust
export function AuditAgencyCust(data) {
  return request({
    url: 'AgencyInfo/AuditAgencyCust',
    method: 'post',
    data: data
  })
}
// 子店铺列表
export function GetAgencyShopList(data) {
  return request({
    url: 'AgencyInfo/GetAgencyShopList',
    method: 'get',
    params: data
  })
}
export function GetAgencyShopApplyList(data) {
  return request({
    url: 'AgencyInfo/GetAgencyShopApplyList',
    method: 'get',
    params: data
  })
}
// 已审核的推送合同AgencyInfo/PushContract
export function PushContract(data) {
  return request({
    url: 'AgencyInfo/PushContract',
    method: 'post',
    data: data
  })
}
// 大仓货品导入
export function ImportGoodsData(data) {
  return request({
    url: 'IndependentWarehouseNew/ImportGoodsData',
    method: 'post',
    data: data
  })
}
// 代发账户 获取打款账户
export function GetAgencyPayAccountList(data) {
  return request({
    url: 'AgencyInfo/GetAgencyPayAccountList',
    method: 'get',
    params: data
  })
}
// 获取独立仓结算价格设置
export function GetUnspecifiedGoodsList(data) {
  return request({
    url: 'Agency/GetUnspecifiedGoodsList',
    method: 'get',
    params: data
  })
}

// 获取收入汇总
export function GetAccountInOutSum(data) {
  return request({
    url: 'Agency/GetAccountInOutSum',
    method: 'get',
    params: data
  })
}
// 获取公司拉下框option
export function GetAccountCompany(data) {
  return request({
    url: 'Agency/GetAccountCompany',
    method: 'get',
    params: data
  })
}
// 通过公司ID拿该公司DF账户
export function GetAccountByCompanyID(data) {
  return request({
    url: 'Agency/GetAccountByCompanyID',
    method: 'get',
    params: data
  })
}

// 新增价格设置
export function AddSpecialSettleRecord(data) {
  return request({
    url: 'Agency/AddSpecialSettleRecord',
    method: 'post',
    data: data
  })
}
// 保存限制数量
export function EditWarehouseLimitNumConfig(data) {
  return request({
    url: 'IndependentWarehouseNew/EditWarehouseLimitNumConfig',
    method: 'post',
    data: data
  })
}

// 银河计划分销商管理查询
export function GetDistributorList(data) {
  return request({
    url: 'Yinhe/GetDistributorList',
    method: 'get',
    params: data
  })
}

// 银河计划分销平台下拉
export function GetAllShopList(data) {
  return request({
    url: 'Yinhe/GetAllShopList',
    method: 'get',
    params: data
  })
}

// 银河计划分销平台详情
export function GetDistributorShopList(data) {
  return request({
    url: 'Yinhe/GetDistributorShopList',
    method: 'get',
    params: data
  })
}

// 银河计划获取所有业务员
export function GetAllOperatorList(data) {
  return request({
    url: 'Yinhe/GetAllOperatorList',
    method: 'get',
    params: data
  })
}

// 银河计划新增分销商保存
export function SaveDistributor(data) {
  return request({
    url: 'Yinhe/SaveDistributor',
    method: 'post',
    data: data
  })
}

// 银河计划导入分销商
export function ImportDistributor(data) {
  return request({
    url: 'Yinhe/ImportDistributor',
    method: 'post',
    data: data
  })
}

// 银河计划编辑分销商信息获取回显
export function GetDistributorDetail(data) {
  return request({
    url: 'Yinhe/GetDistributorDetail',
    method: 'get',
    params: data
  })
}

// 银河计划分销商销售统计
export function GetDistributorSalesvolumeList(data) {
  return request({
    url: 'Yinhe/GetDistributorSalesvolumeList',
    method: 'get',
    params: data
  })
}

// 银河计划分销商销售统计详情
export function GetSalesvolumeByDistributorAndMonth(data) {
  return request({
    url: 'Yinhe/GetSalesvolumeByDistributorAndMonth',
    method: 'get',
    params: data
  })
}
// c店调回、
export function CshopUnSaleGoodsReturnApply(data) {
  return request({
    url: 'IndependentWarehouseNew/CshopUnSaleGoodsReturnApply',
    method: 'post',
    data: data
  })
}

// 获取sku
export function GetWarehouseGoodsByGoodsNo(data) {
  return request({
    url: 'IndependentWarehouseNew/GetWarehouseGoodsByGoodsNo',
    method: 'get',
    params: data
  })
}
// 修改调拨数量
export function GenerateAllocateReturnApplyByGoodsNo(data) {
  return request({
    url: 'IndependentWarehouseNew/GenerateAllocateReturnApplyByGoodsNo',
    method: 'post',
    data: data
  })
}
// 代发客户审核列表
export function GetAgencyCustApplyReviewList(data) {
  return request({
    url: 'AgentDelivery/GetAgencyCustApplyReviewList',
    method: 'get',
    params: data
  })
}
// 代发客户审核导出接口
export function ExportAgencyCustApplyReviewList(data) {
  return request({
    url: 'AgentDelivery/ExportAgencyCustApplyReviewList',
    method: 'get',
    params: data
  })
}

/**
    代发账单导入
 *  2021/11/10
 */
export function SaveDocument(data) {
  return request({
    url: 'recon/Documents/SaveDocument',
    method: 'post',
    data: data
  })
}

// 导入其他费用
export function UploadOtherExpense(data) {
  return request({
    url: 'recon/Reconciliation/UploadOtherExpense',
    method: 'post',
    data: data
  })
}

// 调整单推送NC
export function PushDFAdjustmentData(data) {
  return request({
    url: 'NcReceivable/PushDFAdjustmentData',
    method: 'post',
    data: data
  })
}
// 调整单打包
export function PackageDFAdjustmentData(data) {
  return request({
    url: 'NcReceivable/PackageDFAdjustmentData',
    method: 'post',
    data: data
  })
}

// 调整单导入明细
export function ImportAdjustmentDetail(data) {
  return request({
    url: '/recon/Reconciliation/ImportAdjustmentDetail',
    method: 'post',
    data: data
  })
}
// 调整单导出明细
export function ExportAdjustmentDetail(data) {
  return request({
    url: 'recon/Reconciliation/ExportAdjustmentDetail',
    responseType: 'blob',
    method: 'post',
    data: data
  })
}

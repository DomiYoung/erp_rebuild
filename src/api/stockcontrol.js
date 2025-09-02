// 库存管理

import request from '@/utils/request'
// 获取预计缺货
export function GetInsufficientStockGoodsList(data) {
  return request({
    url: 'SalesVolume/GetInsufficientStockGoodsList',
    method: 'get',
    params: data
  })
}
// 获取低动销商品
export function GetLowSalesProductList(data) {
  return request({
    url: 'SalesVolume/GetLowSalesProductList',
    method: 'get',
    params: data
  })
}
// 获取订单图表
export function GetPurchaseCycleInfo(data) {
  return request({
    url: 'PurchaseOrder/GetPurchaseCycleInfo',
    method: 'get',
    params: data
  })
}
// 查询商品待采购数量
export function GetTobePurchaseGoodsNum(data) {
  return request({
    url: 'SalesVolume/GetTobePurchaseGoodsNum',
    method: 'get',
    params: data
  })
}
// 新品
export function GetProductListByCondition(query) {
  return request({
    url: 'KpiAssess/GetProductListByCondition',
    method: 'get',
    params: query
  })
}
// 获取产品信息
export function GetProductName(query) {
  return request({
    url: 'KpiAssess/GetProductName',
    method: 'get',
    params: query
  })
}
// 保存新品
export function SaveProduct(data) {
  return request({
    url: 'KpiAssess/SaveProduct',
    method: 'post',
    data: data
  })
}
// 删除新品
export function DeleteProduct(data) {
  return request({
    url: 'KpiAssess/DeleteProduct',
    method: 'post',
    data: data
  })
}
// 获取供应商
export function GetProviderListByCondition(query) {
  return request({
    url: 'KpiAssess/GetProviderListByCondition',
    method: 'get',
    params: query
  })
}

// 保存供应商
export function SaveProvider(data) {
  return request({
    url: 'KpiAssess/SaveProvider',
    method: 'post',
    data: data
  })
}

// 更改类别设置
export function SetProviderBrandAndCooperation(data) {
  return request({
    url: 'KpiAssess/SetProviderBrandAndCooperation',
    method: 'post',
    data: data
  })
}

// 删除供应商
export function DeleteProvider(data) {
  return request({
    url: 'KpiAssess/DeleteProvider',
    method: 'post',
    data: data
  })
}
// 获取缺货一览列表
export function GetOutStockListByCondition(data) {
  return request({
    url: 'OutStock/GetOutStockListByCondition',
    method: 'get',
    params: data
  })
}
// 获取采购单列表
export function GetPurchaseListByCondition(data) {
  return request({
    url: 'OutStock/GetPurchaseListByCondition',
    method: 'get',
    params: data
  })
}
// 获取异常订单列表
export function GetAbnormalOrdersList(data) {
  return request({
    url: 'OutStock/GetAbnormalOrdersList',
    method: 'get',
    params: data
  })
}
// 保存备注
export function SaveRemark(data) {
  return request({
    url: 'OutStock/SaveRemark',
    method: 'post',
    data: data
  })
}
// 保存采购备注
export function SavePRemark(data) {
  return request({
    url: 'OutStock/SavePRemark',
    method: 'post',
    data: data
  })
}

// 保存客服备注
export function SaveCsRemark(data) {
  return request({
    url: 'OutStock/SaveCsRemark',
    method: 'post',
    data: data
  })
}
// 异常订单 保存备注
export function SaveAbnormalRemark(data) {
  return request({
    url: 'OutStock/SaveAbnormalRemark',
    method: 'post',
    data: data
  })
}
// 获取商品列表
export function GetProductByPurchaseNo(data) {
  return request({
    url: 'OutStock/GetProductByPurchaseNo',
    method: 'get',
    params: data
  })
}
// 获取缺货店铺
export function GetOutStockShopsByCondition(data) {
  return request({
    url: 'OutStock/GetOutStockShopsByCondition',
    method: 'get',
    params: data
  })
}
// 获取缺货店铺
export function GetOutStockShopsTotalByCondition(data) {
  return request({
    url: 'OutStock/GetOutStockShopsTotalByCondition',
    method: 'get',
    params: data
  })
}

// 近期到货一览
export function GetArrivalGoodsListByCondition(data) {
  return request({
    url: 'OutStock/GetArrivalGoodsListByCondition',
    method: 'get',
    params: data
  })
}
// 获取店铺缺货一览
export function GetOutStockOrdersByCondition(data) {
  return request({
    url: 'OutStock/GetOutStockOrdersByCondition',
    method: 'get',
    params: data
  })
}

// 获取仓库缺货一览
export function GetWarehouses(data) {
  return request({
    url: 'OutStock/GetWarehouses',
    method: 'get',
    params: data
  })
}
// 获取预期缺货
export function GetTotalInsufficientStockGoodsList(data) {
  return request({
    url: 'SalesVolume/GetTotalInsufficientStockGoodsList',
    method: 'get',
    params: data
  })
}

// 获取品牌申请列表
export function QueryBrandWarehouseApplyList(data) {
  return request({
    url: 'BrandVirtualWarehouse/QueryBrandWarehouseApplyList',
    method: 'get',
    params: data
  })
}

// 生成申请
export function GenerateWarehouseTransferApply(data) {
  return request({
    url: 'BrandVirtualWarehouse/GenerateWarehouseTransferApply',
    method: 'post',
    data: data
  })
}

// 申请审批
export function ApprovalApply(data) {
  return request({
    url: 'BrandVirtualWarehouse/ApprovalApply',
    method: 'post',
    data: data
  })
}
// 获取品牌申请详情
export function QueryApplyDetail(data) {
  return request({
    url: 'BrandVirtualWarehouse/QueryApplyDetail',
    method: 'get',
    params: data
  })
}
// 获取查询入库单商品列表
export function QueryStockInGoodsList(data) {
  return request({
    url: 'BrandVirtualWarehouse/QueryWarehouseGoodslist',
    method: 'get',
    params: data
  })
}

// 计算价格
export function CalculateStockInPrice(data) {
  return request({
    url: 'BrandVirtualWarehouse/CalculateStockInPrice',
    method: 'post',
    data: data
  })
}

// 查询加价规则
export function QueryIncreasePriceRuleList(data) {
  return request({
    url: 'BrandVirtualWarehouse/QueryIncreasePriceRuleList',
    method: 'get',
    params: data
  })
}

// 获取供应商名称接口GetProvidersBySKU
export function GetProvidersBySKU(data) {
  return request({
    url: 'SalesVolume/GetPurchaseInfoBySKU',
    method: 'get',
    params: data
  })
}
// 生成预采购单
export function ExportPrePurchaseGoods(data) {
  return request({
    url: 'PrePurchase/ExportPrePurchaseGoods',
    method: 'post',
    data: data
  })
}

// 获取供应商列表
export function GetSupplierList(data) {
  return request({
    url: 'SupplierPropagate/GetSupplierList',
    method: 'get',
    params: data
  })
}

// 获取供应商列表
export function GetBrandListById(data) {
  return request({
    url: 'SupplierPropagate/GetBrandListById',
    method: 'get',
    params: data
  })
}
// 备注
export function UpdateRemark(data) {
  return request({
    url: 'SupplierPropagate/UpdateRemark',
    method: 'post',
    data: data
  })
}
// 供应商list
export function GetProviderList(data) {
  return request({
    url: 'SalesVolume/GetProviderList',
    method: 'get',
    params: data
  })
}
// 保存预采购单
export function SavePrePurchaseGoods(data) {
  return request({
    url: 'PrePurchase/SavePrePurchaseGoods',
    method: 'post',
    data: data
  })
}
// 加入预采购单
export function AddPrePurchaseGoods(data) {
  return request({
    url: 'PrePurchase/AddPrePurchaseGoods',
    method: 'post',
    data: data
  })
}
// 获取预采购单
export function GetPrePurchaseGoods(data) {
  return request({
    url: 'PrePurchase/GetPrePurchaseGoods',
    method: 'get',
    params: data
  })
}
// 删除预采购单里的商品
export function DelPrePurchaseGoods(data) {
  return request({
    url: 'PrePurchase/DelPrePurchaseGoods',
    method: 'post',
    data: data
  })
}
// 查看预采购单数量
export function GetPrePurchaseGoodsCount(data) {
  return request({
    url: 'PrePurchase/GetPrePurchaseGoodsCount',
    method: 'get',
    params: data
  })
}

// 获取人民币
export function GetCNYPrice(data) {
  return request({
    url: 'PrePurchase/GetCNYPrice',
    method: 'get',
    params: data
  })
}
// 预期缺货选择仓库的option接口
export function GetWarehouseList(data) {
  return request({
    url: 'SalesVolume/GetWarehouseList',
    method: 'get',
    params: data
  })
}
// 缺货补给查询页面
export function GetShortageSupplyPageList(data) {
  return request({
    url: 'PurchaseOrder/GetShortageSupplyPageList',
    method: 'get',
    params: data
  })
}
// 销售异常商品仓库
export function GetErpaBaseTblByCodeType(data) {
  return request({
    url: 'PurchaseOrder/GetErpaBaseTblByCodeType',
    method: 'get',
    params: data
  })
}
// 备注信息
export function OperateCompareSaleNumForBH_JOE(data) {
  return request({
    url: 'PurchaseOrder/OperateCompareSaleNumForBH_JOE',
    method: 'post',
    data: data
  })
}
// 销售异常商品信息主列表
export function GetAbnormalSalesVolumeForPurchaseOrderPageList(data) {
  return request({
    url: 'PurchaseOrder/GetAbnormalSalesVolumeForPurchaseOrderPageList',
    method: 'get',
    params: data
  })
}
// 销售异常商品信息子列表
export function GetAbnormalSalesVolumeForChildPageList(data) {
  return request({
    url: 'PurchaseOrder/GetAbnormalSalesVolumeForChildPageList',
    method: 'get',
    params: data
  })
}
// 销售异常商品信息子列表图标数据
export function GetTimeLineDataList(data) {
  return request({
    url: 'Statistic/GetTimeLineDataList',
    method: 'get',
    params: data
  })
}
// 缺货补给导出
export function ExportShortageSupplyPageList(data) {
  return request({
    url: 'PurchaseOrder/ExportShortageSupplyPageList',
    method: 'get',
    params: data
  })
}
// 查询采购单
export function GetPurchaseOrderList(data) {
  return request({
    url: 'Purchase/GetPurchaseOrderList',
    method: 'get',
    params: data
  })
}
// 保存采购单
export function CreatePurchaseOrder(data) {
  return request({
    url: 'Purchase/CreatePurchaseOrder',
    method: 'post',
    data: data
  })
}
// 建单人
export function GetCreateUser(data) {
  return request({
    url: 'Purchase/GetCreateUser',
    method: 'get',
    params: data
  })
}
// 供应商
export function GetProviderByName(data) {
  return request({
    url: 'Purchase/GetProviderByName',
    method: 'get',
    params: data
  })
}
// 获取运费list
export function GetLadingBillList(data) {
  return request({
    url: 'PurchaseCost/GetLadingBillList',
    method: 'get',
    params: data
  })
}
// 保存大运费
export function SaveLadingBill(data) {
  return request({
    url: 'Purchase/SaveLadingBill',
    method: 'post',
    data: data
  })
}

// 列表里获取采购单号
export function LadingRelatedPurchaseList(data) {
  return request({
    url: 'Purchase/LadingRelatedPurchaseList',
    method: 'get',
    params: data
  })
}
// 大运费获取采购单信息
export function GetPurchaseInfo(data) {
  return request({
    url: 'Purchase/GetPurchaseInfo',
    method: 'get',
    params: data
  })
}
// 摊运费
export function ShareLogisticsFee2Purchase(data) {
  return request({
    url: 'Purchase/ShareLogisticsFee2Purchase',
    method: 'post',
    data: data
  })
}
// 大运费获取详情
export function LadingBillDetail(data) {
  return request({
    url: 'Purchase/LadingBillDetail',
    method: 'get',
    params: data
  })
}
// 获取仓库
export function GetPurchaseWarehouse(data) {
  return request({
    url: 'Purchase/GetPurchaseWarehouse',
    method: 'get',
    params: data
  })
}

// 获取商品列表
export function GetGoodsList(data) {
  return request({
    url: 'Purchase/GetGoodsList',
    method: 'get',
    params: data
  })
}
// 根据公司主体和供应商获取汇率
export function GetTaxByUsConpamy(data) {
  return request({
    url: 'Purchase/GetTaxByUsConpamy',
    method: 'get',
    params: data
  })
}

// 获取采购单详情
export function GetPurchaseOrderDetail(data) {
  return request({
    url: 'Purchase/GetPurchaseOrderDetail',
    method: 'get',
    params: data
  })
}

// 修改采购单保存
export function EditCshopGoodsPlan(data) {
  return request({
    url: 'Purchase/EditPurchaseOrder',
    method: 'post',
    data: data
  })
}
// 取消采购单
export function CancelPurchaseOrder(data) {
  return request({
    url: 'Purchase/CancelPurchaseOrder',
    method: 'post',
    data: data
  })
}
export function DeleteLadingBill(data) {
  return request({
    url: 'Purchase/DeleteLadingBill',
    method: 'post',
    data: data
  })
}
// 采购单发起钉钉/飞书申请
export function SendDingTalkApply4PurchaseOrder(data) {
  return request({
    url: 'Purchase/SendDingTalkApply4PurchaseOrder',
    method: 'post',
    data: data
  })
}
// 推送旺店通
export function SendWTDApply4PurchaseOrder(data) {
  return request({
    url: 'Purchase/SendWTDApply4PurchaseOrder',
    method: 'post',
    data: data
  })
}
// 选择类型是调拨单的时候调用
export function GetOrderCountByRequestType(data) {
  return request({
    url: 'Purchase/GetOrderCountByRequestType',
    method: 'get',
    params: data
  })
}
// 拆单
export function SplitPurchaseOrder(data) {
  return request({
    url: 'Purchase/SplitPurchaseOrder',
    method: 'post',
    data: data
  })
}
// 写备注
export function AddRemark2PurchaseOrder(data) {
  return request({
    url: 'Purchase/AddRemark2PurchaseOrder',
    method: 'post',
    data: data
  })
}

// 获取采购单关联的入库单
export function GetStockinDetail(data) {
  return request({
    url: 'Purchase/GetStockinDetail',
    method: 'get',
    params: data
  })
}
// 获取采购单关联的大运费
export function GetPurchaseOrderFreight(data) {
  return request({
    url: 'Purchase/GetPurchaseOrderFreight',
    method: 'get',
    params: data
  })
}

// 获取采购单关联的小运费
export function GetPurchaseOrderInnerFreight(data) {
  return request({
    url: 'Purchase/GetPurchaseOrderInnerFreight',
    method: 'get',
    params: data
  })
}

// 导出
export function ExportPurchaseList(data) {
  return request({
    url: 'Purchase/ExportPurchaseList',
    method: 'get',
    params: data
  })
}
// 导出
export function StopPurchaseOrder(data) {
  return request({
    url: 'Purchase/StopPurchaseOrder',
    method: 'post',
    data: data
  })
}
//! 申请付款请求接口
export function RequestPaymentForm(data) {
  return request({
    url: 'FinancialProcess/RequestPaymentForm',
    method: 'get',
    params: data
  })
}
//! 申请付款的保存接口
export function SavePaymentRequest4Lading(data) {
  return request({
    url: 'FinancialProcess/SavePaymentRequest4Lading',
    method: 'post',
    data: data
  })
}
// 货代公司查询接口
export function GetLogisticsCompanyList(data) {
  return request({
    url: 'Purchase/GetLogisticsCompanyList',
    method: 'get',
    params: data
  })
}
// 货代公司明细回显接口
export function LogisticsCompanyDetail(data) {
  return request({
    url: 'Purchase/LogisticsCompanyDetail',
    method: 'get',
    params: data
  })
}
// 删除货代公司
export function DelLogisticsCompany(data) {
  return request({
    url: 'Purchase/DelLogisticsCompany',
    method: 'post',
    data: data
  })
}
// 货代公司审核
export function AuditLogisticsCompany(data) {
  return request({
    url: 'Purchase/AuditLogisticsCompany',
    method: 'post',
    data: data
  })
}
// 新增编辑保存按钮
export function SaveLogisticsCompany(data) {
  return request({
    url: 'Purchase/SaveLogisticsCompany',
    method: 'post',
    data: data
  })
}
// 判斷是否能合并支付
export function CanApplyPayment(data) {
  return request({
    url: 'Purchase/CanApplyPayment',
    method: 'post',
    data: data
  })
}
// 提交支付钉钉/飞书
export function SendDingTalkPayment4PurchaseOrder(data) {
  return request({
    url: 'Purchase/SendDingTalkPayment4PurchaseOrder',
    method: 'post',
    data: data
  })
}
// 获取部门
export function GetDingDept(data) {
  return request({
    url: 'Purchase/GetDingDept',
    method: 'get',
    params: data
  })
}
// 获取收款方信息
export function GetBankAccountByProviderNo(data) {
  return request({
    url: 'KpiAssess/GetBankAccountByProviderNo',
    method: 'get',
    params: data
  })
}
// 删除收款方账号
export function DeteleBankAccountById(data) {
  return request({
    url: 'KpiAssess/DeteleBankAccountById',
    method: 'post',
    data: data
  })
}
// 大小运费导出接口
export function GetLadingBillListExport(data) {
  return request({
    url: 'Purchase/GetLadingBillListExport',
    method: 'get',
    params: data
  })
}
// 导入
export function ImportPurchaseOrderGoods(data) {
  return request({
    url: 'Purchase/ImportPurchaseOrderGoods',
    method: 'post',
    data: data
  })
}
// 大小运费创建人接口
export function GetLadingBillCreateUserList(data) {
  return request({
    url: 'Purchase/GetLadingBillCreateUserList',
    method: 'get',
    params: data
  })
}
// 供应商模糊搜索，先默认展示10个
export function GetRecentLogisticsCompany(data) {
  return request({
    url: 'Purchase/GetRecentLogisticsCompany',
    method: 'get',
    params: data
  })
}

// 供应商审核
export function AuditProvider(data) {
  return request({
    url: 'KpiAssess/AuditProvider',
    method: 'post',
    data: data
  })
}
// 获取客商主体
export function GetMerchantList(data) {
  return request({
    url: 'KpiAssess/GetMerchantList',
    method: 'get',
    params: data
  })
}
// 图片识别
export function AnalysisImg(data) {
  return request({
    url: 'KpiAssess/AnalysisImg',
    method: 'get',
    params: data
  })
}

//
export function IsLinkedProvider(data) {
  return request({
    url: 'KpiAssess/IsLinkedProvider',
    method: 'get',
    params: data
  })
}

export function IsLinkedHr(data) {
  return request({
    url: 'HongrenAds/IsLinkedHr',
    method: 'get',
    params: data
  })
}

// 保存供应商
export function SaveMerchant(data) {
  return request({
    url: 'KpiAssess/SaveMerchant',
    method: 'post',
    data: data
  })
}

// 供应商详情
export function GetProviderDetail(data) {
  return request({
    url: 'KpiAssess/GetProviderDetail',
    method: 'get',
    params: data
  })
}
// 删除联系人
export function DeteleContactById(data) {
  return request({
    url: 'KpiAssess/DeteleContactById',
    method: 'post',
    data: data
  })
}
// 入库分摊列表
export function GetStockinShareList(data) {
  return request({
    url: 'PurchaseCost/GetStockinShareList',
    method: 'post',
    data: data
  })
}

// 根据入库单获取分摊详情与详情历史
export function GetShareSumaryByStockin(data) {
  return request({
    url: 'PurchaseCost/GetShareSumaryByStockin',
    method: 'get',
    params: data
  })
}
// 根据入库分摊汇总id获取分摊明细
export function GetShareDetailByStockin(data) {
  return request({
    url: 'PurchaseCost/GetShareDetailByStockin',
    method: 'get',
    params: data
  })
}
// 供应商查询接口
export function GetLogisticsCompanyByCondition(data) {
  return request({
    url: 'Purchase/GetLogisticsCompanyByCondition',
    method: 'get',
    params: data
  })
}
// 采购单状态
export function GetPurchaseShareStatusDropDown(data) {
  return request({
    url: 'PurchaseCost/GetPurchaseShareStatusDropDown',
    method: 'get',
    params: data
  })
}
// 关联采购单列表
// 获取建单人列表
export function GetCreateNameList(data) {
  return request({
    url: 'PurchaseCost/GetCreateNameList',
    method: 'get',
    params: data
  })
}
// 获取采购单列表
export function GetPurcahseList(data) {
  return request({
    url: 'PurchaseCost/GetPurcahseList',
    method: 'get',
    params: data
  })
}
// 采购单模糊搜索
export function GetPurchaseListForDDl(data) {
  return request({
    url: 'PurchaseCost/GetPurchaseListForDDl',
    method: 'get',
    params: data
  })
}
// 标记
export function SignPurchaseOrderStatus(data) {
  return request({
    url: 'PurchaseCost/SignPurchaseOrderStatus',
    method: 'post',
    data: data
  })
}
// 获取表头
export function GetPurcahseListToCostHead(data) {
  return request({
    url: 'PurchaseCost/GetPurcahseListToCostHead',
    method: 'get',
    params: data
  })
}
// 根据采购单获取采购费用信息
export function GetCostOrderFromPurchaseOrder(data) {
  return request({
    url: 'PurchaseCost/GetCostOrderFromPurchaseOrder',
    method: 'post',
    data: data
  })
}
// 检查分摊状态
export function CheckStatusForManualFinish(data) {
  return request({
    url: 'PurchaseCost/CheckStatusForManualFinish',
    method: 'get',
    params: data
  })
}
// 推送分摊
export function SyncToNC(data) {
  return request({
    url: 'PurchaseCost/SyncToNC',
    method: 'post',
    data: data
  })
}
export function ShareLogisticsFee2PurchaseCost(data) {
  return request({
    url: 'PurchaseCost/ShareLogisticsFee2Purchase',
    method: 'post',
    data: data
  })
}
// 保存接口
export function SaveLadingBillCost(data) {
  return request({
    url: 'PurchaseCost/SaveLadingBill',
    method: 'post',
    data: data
  })
}
export function GetLadingBillById(data) {
  return request({
    url: 'PurchaseCost/GetLadingBillById',
    method: 'get',
    params: data
  })
}
// 删除
export function DeleteLadingBillCost(data) {
  return request({
    url: 'PurchaseCost/DeleteLadingBill',
    method: 'post',
    data: data
  })
}
// 调拨单号的明细
export function GetAllocateInfo(data) {
  return request({
    url: 'PurchaseCost/GetAllocateInfo',
    method: 'get',
    params: data
  })
}
// 导出入库分摊列表
export function ExportStockinShareList(data) {
  return request({
    url: 'PurchaseCost/ExportStockinShareList',
    method: 'get',
    params: data
  })
}
// 根据销售调拨单号请求
export function GetOrderInfoSingle(data) {
  return request({
    url: 'PurchaseCost/GetOrderInfoSingle',
    method: 'get',
    params: data
  })
}
// 销售分摊列表
export function GetJyShareRatioList(data) {
  return request({
    url: 'PurchaseCost/GetJyShareRatioList',
    method: 'get',
    params: data
  })
}
// 本次分摊列表详细
export function GetJyShareDetailList(data) {
  return request({
    url: 'PurchaseCost/GetJyShareDetailList',
    method: 'get',
    params: data
  })
}
// 采购费用单导出
export function ExportPurchaseOrderOnRouteMaterialsList(data) {
  return request({
    url: 'Purchase/ExportPurchaseOrderOnRouteMaterialsList',
    method: 'get',
    params: data
  })
}

// 获取历史销售数据
export function GetSkuSalesHistoryListByGoodsNo(data) {
  return request({
    url: 'erp/DemandPlan/GetSkuSalesHistoryListByGoodsNo',
    method: 'get',
    params: data
  })
}
// 商品需求计划导入列表
export function GetPageList(data) {
  return request({
    url: 'erp/DemandCountArchive/GetPageList',
    method: 'post',
    data: data
  })
}
// 商品需求计划导入列表 --编辑
export function UpdateDemandPlanAsync(data) {
  return request({
    url: 'erp/DemandPlannedSku/UpdatePsiDemandPlanByWeek',
    method: 'post',
    data: data
  })
}
// 商品需求计划导入列表 --获取备注
export function GetDemandRemarkList(data) {
  return request({
    url: 'erp/DemandCountArchive/GetDemandRemarkList',
    method: 'get',
    params: data
  })
}
// 商品需求计划导入列表 --编辑
export function AddDemandMark(data) {
  return request({
    url: 'erp/DemandCountArchive/AddDemandMark',
    method: 'post',
    data: data
  })
}
// 商品需求计划导入列表 --获取颜色列表
export function GetDemandPlanColorList(data) {
  return request({
    url: 'erp/DemandCountArchive/GetDemandPlanColorList',
    method: 'post',
    data: data
  })
}
// 商品需求计划导入列表--修改颜色列表
export function UpdateDemandPlanColor(data) {
  return request({
    url: 'erp/DemandCountArchive/UpdateDemandPlanColor',
    method: 'post',
    data: data
  })
}
// 商品需求计划导入列表 --数据刷新
export function FeiShuBitableGroupSync(data) {
  return request({
    url: `poas-job/FeiShuBitableGroupSync?groupKey=${data.groupKey}`,
    method: 'post',
    data: null,
    timeout: 1000 * 60 * 10

  })
}
// 商品需求计划导入列表 --数据刷新前置
export function GetRunningStatus(data) {
  return request({
    url: 'poas-job/FeiShuBitableGroupSync/GetRunningStatus',
    method: 'get',
    params: data
  })
}
// <------------------- PSI ----------------------->
// ------------修改生产单的生产数量，只有处于 草稿状态下且
export function UpdateQuantityByDemandPlan(data) {
  return request({
    url: 'ProductionOrder/UpdateQuantityByDemandPlan',
    method: 'post',
    data: data
  })
}
// 需求计划创建委外生产单
export function AddProductionOrder(data) {
  return request({
    url: 'erp/SafetyStock/AddProductionOrder',
    method: 'post',
    data: data
  })
}
// 需求计划删除生产单
export function DeleteProductionOrderByDemandPlan(data) {
  return request({
    url: `ProductionOrder/DeleteProductionOrderByDemandPlan?id=${data.id}`,
    method: 'post',
    data: null
  })
}
// 生产计划查询某一周内交货的委外生
export function QueryProductionOrderByDemandPlan(data) {
  return request({
    url: 'ProductionOrder/QueryProductionOrderByDemandPlan',
    method: 'get',
    params: data
  })
}
// 需求计划PSI查询
export function GetDemandPlannedSkuList(data) {
  return request({
    url: 'erp/DemandPlannedSku/GetDemandPlannedSkuList',
    method: 'post',
    data: data
  })
}
// 需求计划PSI导出
export function ExportDemandPlannedSkuList(data) {
  return request({
    url: 'erp/DemandPlannedSku/ExportDemandPlannedSkuList',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}
// 修改fcst数据
export function UpdateDemandPlan(data) {
  return request({
    url: 'erp/StockPlan/UpdateDemandPlan',
    method: 'post',
    data: data
  })
}

// 下载fcst模板
export function TemplateExport(data) {
  return request({
    url: 'erp/DemandCountArchive/TemplateExport',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}

// 下载fcstMouth模板
export function TemplateMonthExport(data) {
  return request({
    url: 'erp/DemandCountArchive/TemplateMonthExport',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}
// LT保存
export function UpdateDemandPlannLt(data) {
  return request({
    url: 'erp/DemandPlannedSku/UpdateDemandPlannLt',
    method: 'post',
    data: data
  })
}

// MOQ保存
export function UpdateDemandPlannMoq(data) {
  return request({
    url: 'erp/DemandPlannedSku/UpdateDemandPlannMoq',
    method: 'post',
    data: data
  })
}

// 下载fcst模板
export function Import(data) {
  return request({
    url: 'erp/DemandPlannedSku/Import',
    method: 'post',
    data: data
  })
}
// 检验fcst修改是否需要提交审批
export function CheckSubmitApprove(data) {
  return request({
    url: 'erp/DemandPlannedSku/CheckSubmitApprove',
    method: 'post',
    data: data
  })
}
// 需求计划PSI fcst修改更新
export function UpdatePsiDemandPlanByWeek(data) {
  return request({
    url: 'erp/DemandPlannedSku/UpdatePsiDemandPlanByWeek',
    method: 'post',
    data: data
  })
}
// 保存
export function Save(data) {
  return request({
    url: 'erp/FcstApplicationTbl/Save',
    method: 'post',
    data: data
  })
}
// 保存并提交审批
export function SaveWithApprove(data) {
  return request({
    url: 'erp/FcstApplicationTbl/SaveWithApprove',
    method: 'post',
    data: data
  })
}
// 发起审批
export function CreateJJFlow(data) {
  return request({
    url: 'erp/Documents/CreateJJFlow',
    method: 'post',
    data: data
  })
}

// 填写理由并发起审批
export function CreateWithApprove(data) {
  return request({
    url: 'erp/FcstApplicationTbl/CreateWithApprove',
    method: 'post',
    data: data
  })
}
// PSI二期优化
// 历史周
export function GetMapleProductionStockInDetailList(data) {
  return request({
    url: 'erp/DemandPlannedSku/GetMapleProductionStockInDetailList',
    method: 'post',
    data: data
  })
}

// 未来周
export function GetProcessPlanCapacityDetailList(data) {
  return request({
    url: 'erp/DemandPlannedSku/GetProcessPlanCapacityDetailList',
    method: 'post',
    data: data
  })
}
// 未来周
export function UpdateDemandPlannStageType(data) {
  return request({
    url: 'erp/DemandPlannedSku/UpdateDemandPlannStageType',
    method: 'post',
    data: data
  })
}
// psi三期

export function GetDetails(data) {
  return request({
    url: 'erp/FcstApplicationTbl/GetDetails',
    method: 'get',
    params: data
  })
}

export function TransferDemandPlan(data) {
  return request({
    url: 'erp/DemandPlannedSku/TransferDemandPlan',
    method: 'post',
    data: data
  })
}

// <------------------- 停产品分析----------------------->
// 停做SKU查询
export function GetHaltDemandPlannedSkuList(data) {
  return request({
    url: 'erp/HaltProductionSkuAnalyse/GetDemandPlannedSkuList',
    method: 'post',
    data: data
  })
}
// 停产成品BOM查询
export function GetHaltProductionBomList(data) {
  return request({
    url: 'erp/HaltProductionSkuAnalyse/GetHaltProductionBomList',
    method: 'post',
    data: data
  })
}
// 停产成品BOM物料明细查询
export function GetHaltProductionSkuBomDetailList(data) {
  return request({
    url: 'erp/HaltProductionSkuAnalyse/GetHaltProductionSkuBomDetailList',
    method: 'post',
    data: data
  })
}
// BOM使用次数查询
export function GetHaltProductionBomUseCount(data) {
  return request({
    url: 'erp/HaltProductionSkuAnalyse/GetHaltProductionBomUseCount',
    method: 'post',
    data: data
  })
}
// BOM使用次数---分析
export function GetHaltProductionSkuBomCostList(data) {
  return request({
    url: 'erp/HaltProductionSkuAnalyse/GetHaltProductionSkuBomCostList',
    method: 'post',
    data: data
  })
}

// BOM使用次数---单个分析
export function GetHaltProductionSkuBomCostOne(data) {
  return request({
    url: 'erp/HaltProductionSkuAnalyse/GetHaltProductionSkuBomCostOne',
    method: 'post',
    data: data
  })
}

export function GetDemandPlanWeekChangeList(data) {
  return request({
    url: 'erp/DemandPlannedSku/GetDemandPlanWeekChangeList',
    method: 'get',
    params: data
  })
}

// BOM使用次数---单个分析
export function ExportHaltProductionSkuBomCostList(data) {
  return request({
    url: 'erp/HaltProductionSkuAnalyse/ExportHaltProductionSkuBomCostList',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}

export function AutoAddProductionOrderByGoodsNo(data) {
  return request({
    url: 'erp/SafetyStock/AutoAddProductionOrderByGoodsNo',
    method: 'get',
    params: data
  })
}

export function AutoAddProductionOrder(data) {
  return request({
    url: 'erp/SafetyStock/AutoAddProductionOrder',
    method: 'get',
    params: data
  })
}

// 查询采购需求计划组人员
export function GetPsiRoleUserList(data) {
  return request({
    url: 'erp/DemandPlannedSku/GetPsiRoleUserList',
    method: 'get',
    params: data
  })
}
// 查询品牌操作人
export function GetPsiUserBrandList(data) {
  return request({
    url: 'erp/DemandPlannedSku/GetPsiUserBrandList',
    method: 'get',
    params: data
  })
}
// PSI FCST品牌操作人保存
export function SavePsiUserBrandList(data) {
  return request({
    url: 'erp/DemandPlannedSku/SavePsiUserBrandList',
    method: 'post',
    data: data
  })
}

export function ExportHaltProductionSkuBomCostOne(data) {
  return request({
    url: 'erp/HaltProductionSkuAnalyse/ExportHaltProductionSkuBomCostOne',
    method: 'post',
    responseType: 'blob',
    data: data
  })
}
// P审核、反审核
export function UpdateStateMapleProduction(data) {
  return request({
    url: 'ProductionOrder/UpdateStateMapleProduction',
    method: 'post',
    data: data
  })
}
// 采购生产单
export function GetSkuPurchaseOrderList(data) {
  return request({
    url: 'erp/DemandPlannedSku/GetPurchaseOrderList',
    method: 'get',
    params: data
  })
}
export function UpdateStockPlanAnticipationStock(data) {
  return request({
    url: 'erp/DemandPlannedSku/UpdateStockPlanAnticipationStock',
    method: 'post',
    data: data
  })
}
export function EditFcst(data) {
  return request({
    url: 'erp/DemandPlannedSku/EditFcst',
    method: 'post',
    data: data
  })
}
export function SaveFcstApproval(data) {
  return request({
    url: 'erp/DemandPlannedSku/SaveFcstApproval',
    method: 'post',
    data: data
  })
}
export function CheckDemandPlanMonth(data) {
  return request({
    url: 'erp/DemandPlannedSku/CheckDemandPlanMonth',
    method: 'get',
    params: data
  })
}

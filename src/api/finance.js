// 财务管理

import request from '@/utils/request'
// 其他出入库详情
export function GetOtherStockInAndStockOutDetailPagelist(data) {
  return request({
    url: '/StockChangeHistory/GetOtherStockInAndStockOutDetailPagelist',
    method: 'post',
    data: data
  })
}

// 提现记录
export function GetSupplierCashOutList(data) {
  return request({
    url: 'SupplierConsignment/GetSupplierCashOutList',
    method: 'get',
    params: data
  })
}
// 提现记录
export function CashOutApplyAuditing(data) {
  return request({
    url: 'SupplierConsignment/CashOutApplyAuditing',
    method: 'post',
    data: data
  })
}

// 上传红人推广费
export function ImportPromotionCost(data) {
  return request({
    url: 'Settlement/ImportPromotionCost',
    method: 'post',
    data: data
  })
}

// 上传公司垫付
export function ImportDisbursementCost(data) {
  return request({
    url: 'Settlement/ImportDisbursementCost',
    method: 'post',
    data: data
  })
}

// 获取月度账务处理
export function GetMonthlySummaryForCshop(data) {
  return request({
    url: 'Settlement/GetMonthlySummaryForCshop',
    method: 'get',
    params: data
  })
}
// 获取账单
export function GetMonthlySettlementTrackingList4Cshop(data) {
  return request({
    url: 'Settlement/GetMonthlySettlementTrackingList4Cshop',
    method: 'get',
    params: data
  })
}

// 申请付款-详情
export function GetApplyPayment(data) {
  return request({
    url: 'Settlement/GetApplyPayment',
    method: 'get',
    params: data
  })
}
// 初始化广告付款单
export function AdGetApplyPayment(data) {
  return request({
    url: 'AdPaymentOrder/GetApplyPayment',
    method: 'get',
    params: data
  })
}
// 保存广告付款单
export function AdSaveApplyPayment(data) {
  return request({
    url: 'AdPaymentOrder/SaveApplyPayment',
    method: 'post',
    data
  })
}
// 引用广告结算单列表
export function GetSettlementListForPaymentOrder(data) {
  return request({
    url: 'AdPaymentOrder/GetSettlementListForPaymentOrder',
    method: 'get',
    params: data
  })
}
// 确认引用广告结算单
export function ConfirmRefrenceAndGetDetailData(data) {
  return request({
    url: 'AdPaymentOrder/ConfirmRefrenceAndGetDetailData',
    method: 'get',
    params: data
  })
}
// 广告付款单获取推广明细列表
export function GetPromoteDetailInfo(data) {
  return request({
    url: 'AdPaymentOrder/GetPromoteDetailInfo',
    method: 'get',
    params: data
  })
}
// 提交申请付款
export function SaveApplyPayment(data) {
  return request({
    url: 'Settlement/SaveApplyPayment',
    method: 'post',
    data
  })
}
// 收款账号下拉
export function GetPaymentAccount(data) {
  return request({
    url: 'Settlement/GetPaymentAccount',
    method: 'get',
    params: data
  })
}
// 判断收款账号是否相同
export function ContrastPaymentAccount(data) {
  return request({
    url: 'Settlement/ContrastPaymentAccount',
    method: 'get',
    params: data
  })
}
// 获取实付应付
export function SupplierClearings4Finance(data) {
  return request({
    url: 'SupplierClearing/SupplierClearings4Finance',
    method: 'get',
    params: data
  })
}
// 获取税率
export function GetFinancialExRateList(data) {
  return request({
    url: 'TaxRate/GetFinancialExRateList',
    method: 'get',
    params: data
  })
}
// 修改税率
export function SaveFinancialExRate(data) {
  return request({
    url: 'TaxRate/SaveFinancialExRate',
    method: 'post',
    data: data
  })
}
// 获取打款记录
export function GetPaymentRecord(data) {
  return request({
    url: 'FinancialProcess/GetPaymentRecord',
    method: 'get',
    params: data
  })
}
// 保存打款记录
export function SavePaymentRecord(data) {
  return request({
    url: 'FinancialProcess/SavePaymentRecord',
    method: 'post',
    data: data
  })
}

// 应付实付
export function UploadBankSlip(data) {
  return request({
    url: 'SupplierClearing/UploadBankSlip',
    method: 'post',
    data: data
  })
}
// 批量货款结清
export function SupplierClearingSettlement(data) {
  return request({
    url: 'SupplierClearing/SupplierClearingSettlement',
    method: 'post',
    data: data
  })
}
// 获取店铺
export function GetShopDataList(data) {
  return request({
    url: 'FinancialProcess/GetShopDataList',
    method: 'get',
    params: data
  })
}
// 获取币种换算列表
export function GetTradesRateAmount(data) {
  return request({
    url: 'FinancialProcess/GetTradesRateAmount',
    method: 'get',
    params: data
  })
}
// 编辑
export function AddOriginalCurrencyAmount(data) {
  return request({
    url: 'FinancialProcess/AddOriginalCurrencyAmount',
    method: 'post',
    data: data
  })
}
// 计算
export function SaveOriginalCurrencyAmount(data) {
  return request({
    url: 'FinancialProcess/SaveOriginalCurrencyAmount',
    method: 'post',
    data: data
  })
}
//  计算后的详情表
export function GetTradesRateAmountDetail(data) {
  return request({
    url: 'FinancialProcess/GetTradesRateAmountDetail',
    method: 'get',
    params: data
  })
}

//  新 计算按钮
export function CalculateOrderDetailOriginalPrice(data) {
  return request({
    url: 'FinancialProcess/CalculateOrderDetailOriginalPrice',
    method: 'post',
    data: data
  })
}

// 确认到账
export function ConfirmPaymentRecord(data) {
  return request({
    url: 'FinancialProcess/ConfirmPaymentRecord',
    method: 'post',
    data: data
  })
}

// 分销|币种导出的接口
export function ExportFXAmountSource(data) {
  return request({
    url: 'FinancialProcess/ExportFXAmountSource',
    method: 'get',
    params: data
  })
}
// 分销币种|查看认领的接口
export function GetFXTradesPayDataByTradeNo(data) {
  return request({
    url: 'FinancialProcess/GetFXTradesPayDataByTradeNo',
    method: 'get',
    params: data
  })
}
// 分销币种的计算
export function CalcOriginalToRMB(data) {
  return request({
    url: 'FinancialProcess/CalcOriginalToRMB',
    method: 'post',
    data: data
  })
}
// 货款来源的收款方下拉
export function GetReceiverData(data) {
  return request({
    url: 'FinancialProcess/GetReceiverData',
    method: 'get',
    params: data
  })
}

// 货款来源的付款方下拉（客户名称）
export function GetPayerData(data) {
  return request({
    url: 'FinancialProcess/GetPayerData',
    method: 'get',
    params: data
  })
}

// 货款的收款类型下拉
export function GetReceiptType(data) {
  return request({
    url: 'FinancialProcess/GetReceiptType',
    method: 'get',
    params: data
  })
}

// 根据单号查询
export function GetTradeData(data) {
  return request({
    url: 'FinancialProcess/GetTradeData',
    method: 'get',
    params: data
  })
}

// 根据退款单号查询
export function GetRefundTradeData(data) {
  return request({
    url: 'FinancialProcess/GetRefundTradeData',
    method: 'get',
    params: data
  })
}
// 认领确定提交
export function SaveMatchData(data) {
  return request({
    url: 'FinancialProcess/SaveMatchData',
    method: 'post',
    data: data
  })
}

// 获取供应商列表
export function CainiaoStockQueryFlowStatus(data) {
  return request({
    url: 'Cainiao/CainiaoStockQueryFlowStatus',
    method: 'get',
    params: data
  })
}

// 货款来源的查看认领
export function GetFXTradesPayDataByPayNo(data) {
  return request({
    url: 'FinancialProcess/GetFXTradesPayDataByPayNo',
    method: 'get',
    params: data
  })
}
//   平台账单上传
export function PlatformPaymentUpload(data) {
  return request({
    url: 'Settlement/PlatformPaymentUpload',
    method: 'post',
    data: data
  })
}
// 分销币种仓库取值接口
export function GetFXCurrencyWarehouseList(data) {
  return request({
    url: 'FinancialProcess/GetFXCurrencyWarehouseList',
    method: 'get',
    params: data
  })
}
// 分销币种仓库取值接口
export function GetRateByStockoutTime(data) {
  return request({
    url: 'FinancialProcess/GetRateByStockoutTime',
    method: 'get',
    params: data
  })
}
// 香港公司获取国际销售店铺月盈利List
export function GetMonthlyProfitList(data) {
  return request({
    url: 'InternationalSales/GetMonthlyProfitList',
    method: 'get',
    params: data
  })
}
// 修改盈利情况（薪资，房租，贷记单）
export function UpdateProfitInfo(data) {
  return request({
    url: 'InternationalSales/UpdateProfitInfo',
    method: 'post',
    data: data
  })
}
// 获取操作记录
export function GetOpHistoryList(data) {
  return request({
    url: 'InternationalSales/GetOpHistoryList',
    method: 'get',
    params: data
  })
}
// 导出应付实付
export function ExportSupplierClearings(data) {
  return request({
    url: 'SupplierClearing/ExportSupplierClearings',
    method: 'get',
    params: data
  })
}

// 购付汇列表
export function GetSftFileList(data) {
  return request({
    url: 'Settlement/GetSftFileList',
    method: 'get',
    params: data
  })
}
// 购付汇列表导出
export function ExportBaoFuFile(data) {
  return request({
    url: 'Settlement/ExportBaoFuFile',
    method: 'get',
    params: data
  })
}
// 生成报表
export function ReGenerateReport(data) {
  return request({
    url: 'Settlement/ReGenerateReport',
    method: 'post',
    data: data
  })
}
// 下载报表
export function DownLoadReport(data) {
  return request({
    url: 'Settlement/DownLoadReport',
    method: 'post',
    data: data
  })
}

// 上传最终账单，并输入最终结算金额
export function AddFinalSettlementReport(data) {
  return request({
    url: 'Settlement/AddFinalSettlementReport',
    method: 'post',
    data: data
  })
}

// 红人直播订单列表
export function GetStoreLiveDataList(data) {
  return request({
    url: 'SensationStorelive/GetStoreLiveDataList',
    method: 'get',
    params: data
  })
}
// 更新直播数据
export function UpdateStoreLive(data) {
  return request({
    url: 'SensationStorelive/UpdateStoreLive',
    method: 'post',
    data: data
  })
}
// 导入红人直播数据
export function ImportData(data) {
  return request({
    url: 'SensationStorelive/ImportData',
    method: 'get',
    params: data
  })
}
// 查询账单列表
export function QueryImportExcelCustomer(data) {
  return request({
    url: 'MonthlyAfterSalePayment/QueryImportExcelCustomer',
    method: 'get',
    params: data
  })
}
// 导入账单
export function ImportExcelCustomerDetails(data) {
  return request({
    url: 'MonthlyAfterSalePayment/ImportExcelCustomerDetails',
    method: 'post',
    data: data
  })
}

// 单行删除
export function DeleteSingleData(data) {
  return request({
    url: 'SensationStorelive/DeleteSingleData',
    method: 'post',
    data: data
  })
}

// 批量删除
export function DeleteMultipleData(data) {
  return request({
    url: 'SensationStorelive/DeleteMultipleData',
    method: 'post',
    data: data
  })
}

// 删除数量
export function GetCount(data) {
  return request({
    url: 'SensationStorelive/GetCount',
    method: 'get',
    params: data
  })
}

// 财务系统订单转换数据
export function GetConfirmIncomeTradeData(data) {
  return request({
    url: 'IncomeConfirm/GetConfirmIncomeTradeData',
    method: 'get',
    params: data
  })
}

// 月度收入确认处理信息
export function GetMonthlyIncomeConfirmationProgressData(data) {
  return request({
    url: 'IncomeConfirm/GetMonthlyIncomeConfirmationProgressData',
    method: 'get',
    params: data
  })
}

// 月度收入确认处理
export function MonthlyIncomeProcessing(data) {
  return request({
    url: 'IncomeConfirm/MonthlyIncomeProcessing',
    method: 'post',
    data: data
  })
}

// 月度收入查漏
export function GetMissingConfirmIncomeTradeData(data) {
  return request({
    url: 'IncomeConfirm/GetMissingConfirmIncomeTradeData',
    method: 'get',
    params: data
  })
}

// 转换
export function ConfirmMissingTradeData(data) {
  return request({
    url: 'IncomeConfirm/ConfirmMissingTradeData',
    method: 'post',
    data: data
  })
}

// 财务确认收入转换异常记录
export function GetIncomeConvertError(data) {
  return request({
    url: 'IncomeConfirm/GetIncomeConvertError',
    method: 'get',
    params: data
  })
}
// 财务确认收入转换异常记录
export function GetIncomeConvertErrorTest(data) {
  return request({
    url: 'IncomeConfirm/GetIncomeConvertErrorTest',
    method: 'get',
    params: data
  })
}
// 财务确认收入转换异常
export function HandleIncomeConvertError(data) {
  return request({
    url: 'IncomeConfirm/HandleIncomeConvertError',
    method: 'post',
    data: data
  })
}

// 订单转换数据
export function ExportConfirmIncomeTradeData(data) {
  return request({
    url: 'IncomeConfirm/ExportConfirmIncomeTradeData',
    method: 'post',
    data: data
  })
}
// 供应商月对账单列表接口
export function SupplierMonthlyStatementList(data) {
  return request({
    url: 'SupplierClearing/SupplierMonthlyStatementList',
    method: 'get',
    params: data
  })
}
// 供应商月对账单明细接口
export function SupplierStatementDetail(data) {
  return request({
    url: 'SupplierClearing/SupplierStatementDetail',
    method: 'get',
    params: data
  })
}
// 供应商月对账单导出查看详细接口
export function ExportStatementDetail(data) {
  return request({
    url: 'SupplierClearing/ExportStatementDetail',
    method: 'get',
    params: data
  })
}
// 供应商确认开票
export function SupplierConfirmInvoice(data) {
  return request({
    url: 'SupplierClearing/SupplierConfirmInvoice',
    method: 'post',
    data: data
  })
}
// 订单转换数据页面详细
export function GetConfirmIncomeTradeDetailData(data) {
  return request({
    url: 'IncomeConfirm/GetConfirmIncomeTradeDetailData',
    method: 'get',
    params: data
  })
}
// 财务账单处理流程
export function GetFinanceFlow(data) {
  return request({
    url: 'FinanceFlow/GetFinanceFlow',
    method: 'get',
    params: data
  })
}
// 确认已经完成某步骤
export function ConfirmFlowActionCompletion(data) {
  return request({
    url: 'FinanceFlow/ConfirmFlowActionCompletion',
    method: 'post',
    data: data
  })
}

// 操作某步骤
export function TakeAction(data) {
  return request({
    url: 'FinanceFlow/TakeAction',
    method: 'post',
    data: data
  })
}
// 月度退换单退款不退货
export function GetSalesByCondition(data) {
  return request({
    url: 'IncomeConfirm/GetSalesByCondition',
    method: 'get',
    params: data
  })
}
// 账龄主查询
export function GetAccountAge(data) {
  return request({
    url: 'SignOff/GetAccountAge',
    method: 'get',
    params: data
  })
}
// 退货入库
export function GetTabrkthByCondition(data) {
  return request({
    url: 'IncomeConfirm/GetTabrkthByCondition',
    method: 'get',
    params: data
  })
}
// 账龄查看订单
export function GetOrdersByCondition(data) {
  return request({
    url: 'SignOff/GetOrdersByCondition',
    method: 'get',
    params: data
  })
}
// 库龄查询
export function GetWarehouseAgeList(data) {
  return request({
    url: 'Warehouse/GetWarehouseAgeList',
    method: 'get',
    params: data
  })
}
// 账龄客户名称option
export function GetAllSeller(data) {
  return request({
    url: 'SignOff/GetAllSeller',
    method: 'get',
    params: data
  })
}
// 库龄导出
export function ExportWarehouseAgeList(data) {
  return request({
    url: 'Warehouse/ExportWarehouseAgeList',
    method: 'get',
    params: data
  })
}
// 查看账龄表
export function GetAgingByCondition(data) {
  return request({
    url: 'SignOff/GetAgingByCondition',
    method: 'get',
    params: data
  })
}
// 销售日报搜索
export function GetDailyStockOutReportList(data) {
  return request({
    url: 'IncomeConfirm/GetDailyStockOutReportList',
    method: 'get',
    params: data
  })
}
// 销售日报导出
export function ExportDailyStockOutReport(data) {
  return request({
    url: 'IncomeConfirm/ExportDailyStockOutReport',
    method: 'get',
    params: data
  })
}

// 财务收入日报查询
export function GetDailyFinancialReportList(data) {
  return request({
    url: 'IncomeConfirm/GetDailyFinancialReportList',
    method: 'get',
    params: data
  })
}

// 财务收入日报导出
export function ExportDailyFinancialReport(data) {
  return request({
    url: 'IncomeConfirm/ExportDailyFinancialReport',
    method: 'get',
    params: data
  })
}
// 库龄查询滞销品导出
export function ExportWarehouseAgeByUnsalableList(data) {
  return request({
    url: 'Warehouse/ExportWarehouseAgeByUnsalableList',
    method: 'get',
    params: data
  })
}

// 效期管理，修改效期
export function UpdateProductionDate(data) {
  return request({
    url: 'Warehouse/UpdateProductionDate',
    method: 'post',
    data: data
  })
}

// 货款来源导出
export function ExportPaymentRecord(data) {
  return request({
    url: 'FinancialProcess/ExportPaymentRecord',
    method: 'get',
    params: data
  })
}
// 获取保宏税费统计
export function GetBHTaxSum(data) {
  return request({
    url: 'BHTax/GetBHTaxSum',
    method: 'get',
    params: data
  })
}
// 发货毛利查询
export function QueryGrossprofitList(data) {
  return request({
    url: 'GoodsGrossProfit/QueryGrossprofitList',
    method: 'get',
    params: data
  })
}
// 发货毛利导出
export function ExportGrossprofitList(data) {
  return request({
    url: 'GoodsGrossProfit/ExportGrossprofitList',
    method: 'get',
    params: data
  })
}
// 获取保宏税费统计详情
export function GetBHTaxDetail(data) {
  return request({
    url: 'BHTax/GetBHTaxDetail',
    method: 'get',
    params: data
  })
}

//  导出
export function ExportShopTaxDetail(data) {
  return request({
    url: 'BHTax/ExportShopTaxDetail',
    method: 'get',
    params: data
  })
}
// 获取所有币种得汇率
export function GetCurrencyExchangeRate(data) {
  return request({
    url: 'FinancialProcess/GetCurrencyExchangeRate',
    method: 'get',
    params: data
  })
}

// 获取退款单
export function GetRefundOrderPageList(data) {
  return request({
    url: 'OrderManager/GetRefundOrderPageList',
    method: 'get',
    params: data
  })
}
//! 公用一个接口传不同参数
export function GetErpaBaseTblByCodeType(data) {
  return request({
    url: 'PurchaseOrder/GetErpaBaseTblByCodeType',
    method: 'get',
    params: data
  })
}

// 获取退款单明细
export function GetRefundOrderDetailsList(data) {
  return request({
    url: 'OrderManager/GetRefundOrderDetailsList',
    method: 'get',
    params: data
  })
}
//! 业务渠道管控设置仓库列表
export function GetBusinessWarehouseList(data) {
  return request({
    url: 'Warehouse/GetBusinessWarehouseList',
    method: 'get',
    params: data
  })
}

// 审批退款单
export function ApprovalRefundOrder(data) {
  return request({
    url: 'OrderManager/ApprovalRefundOrder',
    method: 'post',
    data: data
  })
}
//! 更换所属公司
export function UpdateSubsidiaryWarehouse(data) {
  return request({
    url: 'Warehouse/UpdateSubsidiaryWarehouse',
    method: 'post',
    data: data
  })
}

// 编辑退款单
export function UpdateRefundOrderInfo(data) {
  return request({
    url: 'OrderManager/UpdateRefundOrderInfo',
    method: 'post',
    data: data
  })
}
// 导出退款单
export function ExportRefundOrderList(data) {
  return request({
    url: 'OrderManager/ExportRefundOrderList',
    method: 'get',
    params: data
  })
}
//! 业务模式下拉
export function GetAllBusinessModeList(data) {
  return request({
    url: 'Warehouse/GetAllBusinessModeList',
    method: 'get',
    params: data
  })
}
//! 店铺业务模式查询
export function GetShopBusinessmodeRelationshipList(data) {
  return request({
    url: 'Warehouse/GetShopBusinessmodeRelationshipList',
    method: 'get',
    params: data
  })
}

//! 店铺业务模式新增编辑
export function OperateShopBusinessmodeRelationship(data) {
  return request({
    url: 'Warehouse/OperateShopBusinessmodeRelationship',
    method: 'post',
    data: data
  })
}

//! 业务模式定义查询
export function GetBusinessModeDefinePageList(data) {
  return request({
    url: 'Warehouse/GetBusinessModeDefinePageList',
    method: 'post',
    data: data
  })
}

//! 业务模式定义新增编辑
export function OperateBusinessModeDefine(data) {
  return request({
    url: 'Warehouse/OperateBusinessModeDefine',
    method: 'post',
    data: data
  })
}

// 退款单一览
export function PaymentRequestList(data) {
  return request({
    url: 'FinancialProcess/PaymentRequestList',
    method: 'get',
    params: data
  })
}

// 查看付款单详情
export function PaymentRequestDetail(data) {
  return request({
    url: 'FinancialProcess/PaymentRequestDetail',
    method: 'get',
    params: data
  })
}
// 新建付款单
export function CreatePaymentForPurchase(data) {
  return request({
    url: 'FinancialProcess/CreatePaymentForPurchase',
    method: 'get',
    params: data
  })
}
// 保存付款单
export function SavePaymentRequestForPurchase(data) {
  return request({
    url: 'FinancialProcess/SavePaymentRequestForPurchase',
    method: 'post',
    data: data
  })
}
// 查询汇率差
export function GetExchangeDiff(data) {
  return request({
    url: 'FinancialProcess/GetExchangeDiff',
    method: 'post',
    data: data
  })
}
// 引用费用单列表查询
export function GetPurchaseLadingPageList(data) {
  return request({
    url: 'Purchase/GetPurchaseLadingPageList',
    method: 'get',
    params: data
  })
}
// 引用对账单列表查询
export function GetCheckOrderQuotePage(data) {
  return request({
    url: 'Purchase/GetCheckOrderQuotePage',
    method: 'get',
    params: data
  })
}
// 红人结算模块 通过供应商获取店铺下拉列表
export function GetShopByProvider(data) {
  return request({
    url: 'Settlement/GetShopByProvider',
    method: 'get',
    params: data
  })
}
// 对账单引用后回显到明细列表数据查询
export function GetCheckOrderQuoteDetials(data) {
  return request({
    url: 'Purchase/GetCheckOrderQuoteDetials',
    method: 'get',
    params: data
  })
}
// 预付单引用后回显到明细列表数据查询
export function GetPrepaymentQuoteDetials(data) {
  return request({
    url: 'Purchase/GetPrepaymentQuoteDetials',
    method: 'get',
    params: data
  })
}

// 费用单引用后回显到明细列表数据查询
export function GetLadingQuoteDetials(data) {
  return request({
    url: 'Purchase/GetLadingQuoteDetials',
    method: 'get',
    params: data
  })
}
// 付款单引用电商/直播单据
export function ReferenceMonthlyDocuments(data) {
  return request({
    url: 'Settlement/ReferenceMonthlyDocuments',
    method: 'get',
    params: data
  })
}
// 付款单详情-货品明细
export function GetPurchaseProductDetail(data) {
  return request({
    url: 'Purchase/GetPurchaseProductDetail',
    method: 'get',
    params: data
  })
}
// 付款单详情-库存明细
export function GetPurchaseStockDetail(data) {
  return request({
    url: 'Purchase/GetPurchaseStockDetail',
    method: 'get',
    params: data
  })
}
// 付款单详情-入库单明细
export function GetPurchaseStockinOrderDetail(data) {
  return request({
    url: 'Purchase/GetPurchaseStockinOrderDetail',
    method: 'get',
    params: data
  })
}
// 付款单详情-退货单明细
export function GetPurchaseRefundDetail(data) {
  return request({
    url: 'Purchase/GetPurchaseRefundDetail',
    method: 'get',
    params: data
  })
}
// 同意审批
export function ApprovalPaymentRequest(data) {
  return request({
    url: 'FinancialProcess/ApprovalPaymentRequest',
    method: 'post',
    data: data
  })
}
// 驳回审批
export function RejectPaymentRequest(data) {
  return request({
    url: 'FinancialProcess/RejectPaymentRequest',
    method: 'post',
    data: data
  })
}
// 撤销审批
export function ReCallPaymentRequest(data) {
  return request({
    url: 'FinancialProcess/ReCallPaymentRequest',
    method: 'post',
    data: data
  })
}

// 获取钉钉/飞书审批状态
export function SyncDingTalkApprovalStatus(data) {
  return request({
    url: 'FinancialProcess/SyncDingTalkApprovalStatus',
    method: 'post',
    data: data
  })
}
// 线下跟踪取消到账
export function CancelReceiptToAccount(data) {
  return request({
    url: 'FinancialProcess/CancelReceiptToAccount',
    method: 'post',
    data: data
  })
}
// 线下跟踪删除收款
export function DeleteReceipt(data) {
  return request({
    url: 'FinancialProcess/DeleteReceipt',
    method: 'post',
    data: data
  })
}
// 同步钉钉/飞书
export function GetDingRequest(data) {
  return request({
    url: 'FinancialProcess/GetDingRequest',
    method: 'post',
    data: data
  })
}
// 调用客商列表
export function GetCompanyByName(data) {
  return request({
    url: 'Warehouse/GetCompanyByName',
    method: 'get',
    params: data
  })
}
// 获取通联申请单列表
export function QueryApplyList(data) {
  return request({
    url: 'TongLian/QueryApplyList',
    method: 'get',
    params: data
  })
}
// 调用财务收款款列表
export function GetCommodityDemandPageList(data) {
  return request({
    url: 'FinancialProcess/GetCommodityDemandPageList',
    method: 'get',
    params: data
  })
}
// 上传表格
export function ImportReceivablesInfoFromFinance(data) {
  return request({
    url: 'FinancialProcess/ImportReceivablesInfoFromFinance',
    method: 'post',
    data: data
  })
}
// 根据多笔收款单号 获取查看认领记录
export function GetFXTradesPayDataByTradeNos(data) {
  return request({
    url: 'FinancialProcess/GetFXTradesPayDataByTradeNos',
    method: 'get',
    params: data
  })
}
// 生成申请单
export function DepartApply(data) {
  return request({
    url: 'TongLian/DepartApply',
    method: 'post',
    data: data
  })
}
// 获取订单金额
export function PreCalcApplyAmount(data) {
  return request({
    url: 'TongLian/PreCalcApplyAmount',
    method: 'get',
    params: data
  })
}
// 锁汇
export function ApplyLock(data) {
  return request({
    url: 'TongLian/ApplyLock',
    method: 'get',
    params: data
  })
}
// 获取业务添加打款
export function GetBankPaymentRecord(data) {
  return request({
    url: 'FinancialProcess/GetBankPaymentRecord',
    method: 'get',
    params: data
  })
}
// 执行申请单
export function ApplyExec(data) {
  return request({
    url: 'TongLian/ApplyExec',
    method: 'get',
    params: data
  })
}
// 匹配
export function MatchReceivablesRecordsPayNo(data) {
  return request({
    url: 'FinancialProcess/MatchReceivablesRecordsPayNo',
    method: 'post',
    data: data
  })
}

// 通联付汇
export function SyncApply(data) {
  return request({
    url: 'TongLian/SyncApply',
    method: 'get',
    params: data
  })
}
// 出入库列表查询
export function GetOtherStockInAndStockOutPagelist(data) {
  return request({
    url: 'StockChangeHistory/GetOtherStockInAndStockOutPagelist',
    method: 'get',
    params: data
  })
}

// 出入库明细查询
export function GetDetailsByOrderNo(data) {
  return request({
    url: 'StockChangeHistory/GetDetailsByOrderNo',
    method: 'get',
    params: data
  })
}

// 新增
export function SaveToNcPost(data) {
  return request({
    url: 'StockChangeHistory/SaveToNcPost',
    method: 'post',
    data: data
  })
}
// 其他出入库处理 获取组织
export function GetOtherStockNcOrgName(data) {
  return request({
    url: 'StockChangeHistory/GetOtherStockNcOrgName',
    method: 'get',
    params: data
  })
}

export function GetOtherStockNcOrgIndex(data) {
  return request({
    url: 'nc/Org/GetOrgCode',
    method: 'get',
    params: data
  })
}

// C店结算成本列表
export function SettlementDetailsQueryList(data) {
  return request({
    url: 'SettlementDetails/SettlementDetailsQueryList',
    method: 'get',
    params: data
  })
}

// C店结算成本列表试算
export function CommodityBudget(data) {
  return request({
    url: 'SettlementDetails/CommodityBudget',
    method: 'get',
    params: data
  })
}

// C店结算成本修改
export function SettlementDetailsUpdateByGoodcost(data) {
  return request({
    url: 'SettlementDetails/SettlementDetailsUpdateByGoodcost',
    method: 'post',
    data: data
  })
}

// C店结算成本列表试算
export function SettlementDetailsRecalculation(data) {
  return request({
    url: 'SettlementDetails/SettlementDetailsRecalculation',
    method: 'post',
    data: data
  })
}
// 获取结转list
export function GetShopCarryForWardList(data) {
  return request({
    url: 'ShopCarryForward/GetShopCarryForWardList',
    method: 'get',
    params: data
  })
}

// 根据客户网名获取客户主体以及合同;
export function GetNameContractno(data) {
  return request({
    url: 'FinancialProcess/GetNameContractno',
    method: 'get',
    params: data
  })
}
// 上传结转单
export function UploadForWardExcel(data) {
  return request({
    url: 'ShopCarryForward/UploadForWardExcel',
    method: 'post',
    data: data
  })
}
// 获取结转公司
export function GetInternalCompany(data) {
  return request({
    url: 'ShopCarryForward/GetInternalCompany',
    method: 'get',
    params: data
  })
}
// 结转
export function CreateShopCarryPostRec(data) {
  return request({
    url: 'ShopCarryForward/CreateShopCarryPostRec',
    method: 'post',
    data: data
  })
}

// 删除
export function DeleteShopCarryPostRec(data) {
  return request({
    url: 'ShopCarryForward/DeleteShopCarryPostRec',
    method: 'post',
    data: data
  })
}
// 获取客户列表模糊搜索
export function GetFxCustomerListByName(data) {
  return request({
    url: 'FinancialProcess/GetFxCustomerListByName',
    method: 'get',
    params: data
  })
}
//! 收款发布新增
export function AddReceivablesInfoFromFinance(data) {
  return request({
    url: 'FinancialProcess/AddReceivablesInfoFromFinance',
    method: 'post',
    data: data
  })
}
//! 删除到账
export function DeleteReceivablesInfoFromFinance(data) {
  return request({
    url: 'FinancialProcess/DeleteReceivablesInfoFromFinance',
    method: 'post',
    data: data
  })
}
//! 取消认领
export function CancelIs_claimed(data) {
  return request({
    url: 'FinancialProcess/CancelIs_claimed',
    method: 'post',
    data: data
  })
}
export function UploadDelegateAgreementByid(data) {
  return request({
    url: 'FinancialProcess/UploadDelegateAgreementByid',
    method: 'post',
    data: data
  })
}
// 提交签收
export function ConfirmReceipt(data) {
  return request({
    url: 'FinancialProcess/ConfirmReceipt',
    method: 'post',
    data: data
  })
}
// 查看签收图片
export function GetPicture(data) {
  return request({
    url: 'FinancialProcess/GetPicture',
    method: 'get',
    params: data
  })
}

// 解析明细
export function GetErroList(data) {
  return request({
    url: 'FinancialProcess/GetErroList',
    method: 'get',
    params: data
  })
}

// 确认上传
export function ConfirmReceivablesStatus(data) {
  return request({
    url: 'FinancialProcess/ConfirmReceivablesStatus',
    method: 'post',
    data: data
  })
}

// 取消上传
export function UpdateReceivablesStatus(data) {
  return request({
    url: 'FinancialProcess/UpdateReceivablesStatus',
    method: 'post',
    data: data
  })
}
//! 收款账户列表
export function GetInnerFundAccountList(data) {
  return request({
    url: 'FundAccount/GetInnerFundAccountList',
    method: 'get',
    params: data
  })
}

// 账户详情
export function GetInnerFundAccountById(data) {
  return request({
    url: 'FundAccount/GetInnerFundAccountById',
    method: 'get',
    params: data
  })
}

// 删除账户
export function DisableInnerFundAccount(data) {
  return request({
    url: 'FundAccount/DisableInnerFundAccount',
    method: 'post',
    data: data
  })
}

// 新增收款账户
export function SaveInnerFundAccount(data) {
  return request({
    url: 'FundAccount/SaveInnerFundAccount',
    method: 'post',
    data: data
  })
}

//! 线下收款列表和资金发布条数
export function GetListCount(data) {
  return request({
    url: 'RemitClaim/GetListCount',
    method: 'get',
    params: data
  })
}
// 线下收款查看详情
export function GetRemitDetail(data) {
  return request({
    url: 'RemitClaim/GetRemitDetail',
    method: 'get',
    params: data
  })
}
// 线下收款的收款类型下拉
export function GetReceiveType(data) {
  return request({
    url: 'RemitClaim/GetReceiveType',
    method: 'get',
    params: data
  })
}
//! 资金发布列表
export function GetMoneyPublishList(data) {
  return request({
    url: 'RemitClaim/GetMoneyPublishList',
    method: 'get',
    params: data
  })
}
// 收款方得接口
export function GetReceiveCompanyDDL(data) {
  return request({
    url: 'RemitClaim/GetReceiveCompanyDDL',
    method: 'get',
    params: data
  })
}
// 收款方根据业务类型获取
export function GetUsCompanyByReceivables(data) {
  return request({
    url: 'RemitClaim/GetUsCompanyByReceivables',
    method: 'get',
    params: data
  })
}
// 线下收款列表大列表
export function GetReceiveListPage(data) {
  return request({
    url: 'RemitClaim/GetReceiveListPage',
    method: 'get',
    params: data
  })
}
// 线下收款列表导出
export function ExportReceiveListPage(data) {
  return request({
    url: 'RemitClaim/ExportReceiveListPage',
    method: 'get',
    params: data
  })
}
// 线下收款去认领
export function GetFinancialRemits(data) {
  return request({
    url: 'RemitClaim/GetFinancialRemits',
    method: 'get',
    params: data
  })
}
// 线下收款确认认领
export function ConfirmClaim(data) {
  return request({
    url: 'RemitClaim/ConfirmClaim',
    method: 'post',
    data: data
  })
}
// 线下收款图片识别
export function GetTextFromImg(data) {
  return request({
    url: 'RemitClaim/GetTextFromImg',
    method: 'post',
    data: data
  })
}
// 线下收款上传截图
export function UploadBase64Img(data) {
  return request({
    url: 'RemitClaim/UploadBase64Img',
    method: 'post',
    data: data
  })
}
// 线下收款 源单单号
export function GetPaymentDetailForNew(data) {
  return request({
    url: 'RemitClaim/GetPaymentDetailForNew',
    method: 'get',
    params: data
  })
}
// 线下收款 保存
export function SaveRemit(data) {
  return request({
    url: 'RemitClaim/SaveRemit',
    method: 'post',
    data: data
  })
}
// 线下收款 客户网名
export function GetCustomerInfoByNickName(data) {
  return request({
    url: 'RemitClaim/GetCustomerInfoByNickName',
    method: 'get',
    params: data
  })
}
// 线下收款 可用余额
export function GetCustomerBalance(data) {
  return request({
    url: 'RemitClaim/GetCustomerBalance',
    method: 'get',
    params: data
  })
}
// 修改认领状态
export function ChangePaymentStatus(data) {
  return request({
    url: 'RemitClaim/ChangePaymentStatus',
    method: 'post',
    data: data
  })
}
// 资金发布去认领弹出框
export function GetCustomerRemit(data) {
  return request({
    url: 'RemitClaim/GetCustomerRemit',
    method: 'get',
    params: data
  })
}
// 根据收款公司请求收款账号
export function GetUsBankDDL(data) {
  return request({
    url: 'RemitClaim/GetUsBankDDL',
    method: 'get',
    params: data
  })
}
// 根据收款公司、业务类型请求收款账号
export function GetUsBankByReceivables(data) {
  return request({
    url: 'RemitClaim/GetUsBankByReceivables',
    method: 'get',
    params: data
  })
}
// 根据type获取账号下拉框
export function GetUSBankDDLByType(data) {
  return request({
    url: 'RemitClaim/GetUSBankDDLByType',
    method: 'get',
    params: data
  })
}
// 资金发布新增修改保存接口
export function AddReceivablesInfoFromFinanceV2(data) {
  return request({
    url: 'FinancialProcess/AddReceivablesInfoFromFinanceV2',
    method: 'post',
    data: data
  })
}
// 根据id获取详情
export function GetFinancePublishDetail(data) {
  return request({
    url: 'RemitClaim/GetFinancePublishDetail',
    method: 'get',
    params: data
  })
}
// 申请通过，驳回等
export function ChangeFinancePublishStatus(data) {
  return request({
    url: 'RemitClaim/ChangeFinancePublishStatus',
    method: 'post',
    data: data
  })
}
//! 新的线下订单列表
export function GetOfflineOrderList(data) {
  return request({
    url: 'OfflineOrder/GetOfflineOrderList',
    method: 'get',
    params: data
  })
}
// 列表详情
export function GetOfflineOrderDetail(data) {
  return request({
    url: 'OfflineOrder/GetOfflineOrderDetail',
    method: 'get',
    params: data
  })
}
// 计算接口
export function CalculateDetailOrigin(data) {
  return request({
    url: 'OfflineOrder/CalculateDetailOrigin',
    method: 'post',
    data: data
  })
}
// 保存得接口
export function SaveOfflineOriginInfo(data) {
  return request({
    url: 'OfflineOrder/SaveOfflineOriginInfo',
    method: 'post',
    data: data
  })
}
// 根据业务类型请求认领状态RemitClaim/GetRemitStatusDDL?type=1
export function GetRemitStatusDDL(data) {
  return request({
    url: 'RemitClaim/GetRemitStatusDDL',
    method: 'get',
    params: data
  })
}
// 付款订单得校验
export function CheckPaymentOrder(data) {
  return request({
    url: 'OfflineOrder/CheckPaymentOrder',
    method: 'get',
    params: data
  })
}
// 线下订单的导出
export function ExportOfflineOrderList(data) {
  return request({
    url: 'OfflineOrder/ExportOfflineOrderList',
    method: 'get',
    params: data
  })
}
// 其他入库处理
export function ExportOtherStockInAndStockOutPagelist(data) {
  return request({
    url: 'StockChangeHistory/ExportOtherStockInAndStockOutPagelist',
    method: 'post',
    data: data
  })
}

// 客户资金流水列表
export function GetDepositRecord(data) {
  return request({
    url: 'RemitClaim/GetDepositRecord',
    method: 'get',
    params: data
  })
}
// 客户资金流水列表
export function ExportDepositRecord(data) {
  return request({
    url: 'RemitClaim/ExportDepositRecord',
    method: 'get',
    params: data
  })
}
// 红人结算账单配置列表
export function GetKolShopSettlementConfigList(data) {
  return request({
    url: 'KOLHandle/GetKolShopSettlementConfigList',
    method: 'get',
    params: data
  })
}
// 查看分润比明细
export function GetKolShopSettlementConfigByShopNo(data) {
  return request({
    url: 'KOLHandle/GetKolShopSettlementConfigByShopNo',
    method: 'get',
    params: data
  })
}

// 保存 红人结算账单配置主表数据
export function UpdateKolShopSettlementConfig(data) {
  return request({
    url: 'KOLHandle/UpdateKolShopSettlementConfig',
    method: 'post',
    data: data
  })
}
// 保存 分润类型及数据
export function UpdateKolParm(data) {
  return request({
    url: 'KOLHandle/UpdateKolParm',
    method: 'post',
    data: data
  })
}

// 删除
export function DeleteKolShopSettlementConfigInfo(data) {
  return request({
    url: 'KOLHandle/DeleteKolShopSettlementConfigInfo',
    method: 'get',
    params: data
  })
}
// nc财务报表
export function RHSSummaryInquire(data) {
  return request({
    url: 'Summary/RHSSummaryInquire',
    method: 'get',
    params: data
  })
}
// nc财务报表导入
export function RHSSummaryImport(data) {
  return request({
    url: 'Summary/RHSSummaryImport',
    method: 'post',
    data: data
  })
}
// nc财务报表生成减值数据
export function RHSSummaryCreate(data) {
  return request({
    url: 'nc/NcAssetImpairment/Create',
    method: 'post',
    data: data
  })
}
// 获取存货周转及长尾情况分析
export function RHSSummaryReportForms(data) {
  return request({
    url: 'Summary/RHSSummaryReportForms',
    method: 'get',
    params: data
  })
}
// 内部销售报表明细
export function InternalSalesReportForm(data) {
  return request({
    url: 'Summary/InternalSalesReportForm',
    method: 'get',
    params: data
  })
}

// 分仓库长尾存货
export function GetInventorysubWarehouse(data) {
  return request({
    url: 'Summary/GetInventorysubWarehouse',
    method: 'get',
    params: data
  })
}

// 客商银行账户列表
export function GetFundAccountList(data) {
  return request({
    url: 'FundAccount/GetFundAccountList',
    method: 'get',
    params: data
  })
}

// 内部销售报表明细导入
export function ImportInternalSalesReport(data) {
  return request({
    url: 'Summary/ImportInternalSalesReport',
    method: 'post',
    data: data
  })
}

// 内部销售报表汇总
export function InternalSalesSummaryReportForm(data) {
  return request({
    url: 'Summary/InternalSalesSummaryReportForm',
    method: 'get',
    params: data
  })
}
// 创建客商银行账户
export function SubmitFundAccount(data) {
  return request({
    url: 'FundAccount/SubmitFundAccount',
    method: 'post',
    data: data
  })
}

// 客商银行账户详情
export function GetFundAccountDetail(data) {
  return request({
    url: 'FundAccount/GetFundAccountDetail',
    method: 'get',
    params: data
  })
}

// 存货期末余额构成
export function GetEndingBalanceInventory(data) {
  return request({
    url: 'Summary/GetEndingBalanceInventory',
    method: 'get',
    params: data
  })
}
// 作废
export function SettingInvalid(data) {
  return request({
    url: 'FundAccount/SettingInvalid',
    method: 'get',
    params: data
  })
}

// 批量推送
export function BathPushOtherInOut(data) {
  return request({
    url: 'StockChangeHistory/BathPushOtherInOut',
    method: 'post',
    data
  })
}
// 客商结转推送
export function PushShopCarryForWard(data) {
  return request({
    url: 'ShopCarryForward/PushShopCarryForWard',
    method: 'post',
    data
  })
}
// 客商余额打包
export function PackageShopCarryForWard(data) {
  return request({
    url: 'ShopCarryForward/PackageShopCarryForWard',
    method: 'post',
    data
  })
}
// 菜鸟仓汇率导入
export function ImportSaveFinancialExRate(data) {
  return request({
    url: 'TaxRate/ImportSaveFinancialExRate',
    method: 'post',
    data
  })
}

// 报表导出
export function ExportInternalSalesReportForm(data) {
  return request({
    url: 'Summary/ExportInternalSalesReportForm',
    method: 'get',
    params: data
  })
}
// 已对账商品
export function GetReconciledProduct(data) {
  return request({
    url: 'ShopSettlement/GetReconciledProduct',
    method: 'get',
    params: data
  })
}
// 未确认收入查询列表
export function GetNotRecognitionRevenueList(data) {
  return request({
    url: 'Summary/GetNotRecognitionRevenueList',
    method: 'get',
    params: data
  })
}

// 同步NC数据
export function ImportInternalSourceData(data) {
  return request({
    url: 'Summary/ImportInternalSourceData',
    method: 'get',
    params: data
  })
}
// 生成内部销售报表
export function GenerateInternalSalesReportFormData(data) {
  return request({
    url: 'Summary/GenerateInternalSalesReportFormData',
    method: 'get',
    params: data
  })
}
// 未对账商品
export function GetUnReconciliationProduct(data) {
  return request({
    url: 'ShopSettlement/GetUnReconciliationProduct',
    method: 'get',
    params: data
  })
}
// 导出未确认收入数据
export function ExportNotRecognitionRevenueData(data) {
  return request({
    url: 'Summary/ExportNotRecognitionRevenueData',
    method: 'get',
    params: data
  })
}

// 导出
export function ExportByMonth(data) {
  return request({
    url: 'ShopSettlement/ExportByMonth',
    method: 'get',
    params: data
  })
}
// 其他出入库处理导入
export function ImportToNcPost(data) {
  return request({
    url: 'StockChangeHistory/ImportToNcPost',
    method: 'post',
    data
  })
}

// 付款单一览导出
export function ExportPaymentRequestList(data) {
  return request({
    url: 'FinancialProcess/ExportPaymentRequestList',
    method: 'get',
    params: data
  })
}

// 支付宝账单流水
// 分类金额汇总
export function GetAlipaySummary(data) {
  return request({
    url: 'AlipayBilling/GetAlipaySummary',
    method: 'get',
    params: data
  })
}

// 其他-明细列表
export function GetAlipayBillingDetails(data) {
  return request({
    url: 'AlipayBilling/GetAlipayBillingDetails',
    method: 'get',
    params: data
  })
}

// 其他-明细 导出
export function ExportAlipayBillingDetails(data) {
  return request({
    url: 'AlipayBilling/ExportAlipayBillingDetails',
    method: 'get',
    params: data
  })
}

// 重新分类
export function RefreshAliPayBillingFromOtherType(data) {
  return request({
    url: 'AlipayBilling/RefreshAliPayBillingFromOtherType',
    method: 'get',
    params: data
  })
}

// 模板生成报表
export function NcGenerateReportFromTemplate(data) {
  return request({
    url: 'NcReportTemplate/NcGenerateRportFromTemplate',
    method: 'get',
    params: data
  })
}

// 删除模板
export function NcDeleteReportFromTemplate(data) {
  return request({
    url: 'NcReportTemplate/NcDeleteReportFromTemplate',
    method: 'get',
    params: data
  })
}

// 删除报表
export function NcDeleteReportFromReport(data) {
  return request({
    url: 'NcReportTemplate/NcDeleteReportFromReport',
    method: 'get',
    params: data
  })
}
// 拉取序时账
export function GetVoucherDataReportByRabbit(data) {
  return request({
    url: 'nc/VoucherDataReport/GetVoucherDataReportByRabbit',
    method: 'get',
    params: data
  })
}
// nc同步汇率
export function GetExchangeByOracle(data) {
  return request({
    url: 'oracle/SyncExchange/GetExchangeByOracle',
    method: 'get',
    params: data
  })
}
// 账单支付宝模板配置
// 查询默认模板
export function GetDefaultSettlementConfig(data) {
  return request({
    url: 'CshopClearingConfig/GetDefaultSettlementConfig',
    method: 'get',
    params: data
  })
}

// 新增/编辑
export function AddOrUpdateDefaultSettlementConfig(data) {
  return request({
    url: 'CshopClearingConfig/AddOrUpdateDefaultSettlementConfig',
    method: 'post',
    data
  })
}

// 批量修改店铺配置
export function BatchUpdateShopsSettlementConfig(data) {
  return request({
    url: 'CshopClearingConfig/BatchUpdateShopsSettlementConfig',
    method: 'post',
    data
  })
}

// 红人结算统计报表
// 统计店铺账单信息
export function GetCshopSettleList(data) {
  return request({
    url: 'CshopSettle/GetCshopSettleList',
    method: 'get',
    params: data
  })
}

// 汇总图表
export function GetCshopSettleMap(data) {
  return request({
    url: 'CshopSettle/GetCshopSettleMap',
    method: 'get',
    params: data
  })
}

// 导出 支付宝账单流水
export function ExportAllAlipayBillingDetails(data) {
  return request({
    url: 'AlipayBilling/ExportAllAlipayBillingDetails',
    method: 'get',
    params: data
  })
}
// 支付宝流水交易类型比对
export function CompareAlipayValue(data) {
  return request({
    url: 'CshopClearingConfig/CompareAlipayValue',
    method: 'post',
    data
  })
}
// 采购发票列表查询
export function GetPurchaseInvoiceList(data) {
  return request({
    url: 'Purchase/GetPurchaseInvoiceList',
    method: 'get',
    params: data
  })
}

// 获取发票详情
export function GetPurchaseInvoiceDetail(data) {
  return request({
    url: 'Purchase/GetPurchaseInvoiceDetail',
    method: 'get',
    params: data
  })
}
// 新建红人结算发票
export function GetKolInvoiceDetail(data) {
  return request({
    url: 'Settlement/GetKolInvoiceDetail',
    method: 'get',
    params: data
  })
}
// 查看红人结算发票
export function GetKolInvoiceDetailById(data) {
  return request({
    url: 'Settlement/GetKolInvoiceDetailById',
    method: 'get',
    params: data
  })
}
// 查看发票夹详情
export function GetInvoiceDetail(data) {
  return request({
    url: 'hr/AdInvoicePackage/GetInvoiceDetail',
    method: 'get',
    params: data
  })
}
// 获取发票查看链接
export function GetViewInvoiceById(data) {
  return request({
    url: 'invoice/InvoiceOperate/GetViewInvoiceById',
    method: 'get',
    params: data
  })
}
// 红人结算发票确认引用电商/直播单据
export function ReferenceMonthlyDocumentsInvoice(data) {
  return request({
    url: 'Settlement/ReferenceMonthlyDocumentsInvoice',
    method: 'get',
    params: data
  })
}
// 获取编辑版本列表
export function GetEditTemplateExcelList(data) {
  return request({
    url: 'NcReportTemplate/GetEditTemplateExcelList',
    method: 'get',
    params: data
  })
}

// 发票详情引用采购单
export function RefPurchaseOrderForInvoice(data) {
  return request({
    url: 'Purchase/RefPurchaseOrderForInvoice',
    method: 'get',
    params: data
  })
}
// 财务报表-查询报表
export function GetReportById(data) {
  return request({
    url: 'NcReport/GetReportById',
    method: 'get',
    params: data
  })
}

// 发票详情引用对账单
export function RefPurchaseCheckOrderForInvoice(data) {
  return request({
    url: 'Purchase/RefPurchaseCheckOrderForInvoice',
    method: 'get',
    params: data
  })
}

// 财务报表-保存模板
export function SaveNcReportTemplateWithDynamic(data) {
  return request({
    url: 'NcReportTemplate/SaveNcReportTemplateWithDynamic',
    method: 'post',
    data: data
  })
}

// 获取财务报表list
export function GetReportList(data) {
  return request({
    url: 'NcReport/GetReportList',
    method: 'get',
    params: data
  })
}

// 源单详情明细列表，数量变化后获得采购单金额
export function GetInvoiceOrderSingleData(data) {
  return request({
    url: 'Purchase/GetInvoiceOrderSingleData',
    method: 'get',
    params: data
  })
}
// 财务报表-模板详情
export function GetTemplateExcel(data) {
  return request({
    url: 'NcReportTemplate/GetTemplateExcel',
    method: 'get',
    params: data
  })
}

// 验证发票
export function VerifyInvoice(data) {
  return request({
    url: 'Purchase/VerifyInvoice',
    method: 'get',
    params: data
  })
}

// 发票财务校验
export function CheckPurchaseInvoice(data) {
  return request({
    url: 'Purchase/CheckPurchaseInvoice',
    method: 'post',
    data: data
  })
}

// 根据发票类型和供应商获取发票代码
export function GetOrgInvoiceCode(data) {
  return request({
    url: 'Purchase/GetOrgInvoiceCode',
    method: 'get',
    params: data
  })
}

// 保存采购发票
export function SavePurchaseInvoice(data) {
  return request({
    url: 'Purchase/SavePurchaseInvoice',
    method: 'post',
    data: data
  })
}
// 保存红人结算发票
export function SaveKolInvoice(data) {
  return request({
    url: 'Settlement/SaveKolInvoice',
    method: 'post',
    data: data
  })
}
// 数据源list
export function GetReportDataSourceList(data) {
  return request({
    url: 'NcReportTemplate/GetReportDataSourceList',
    method: 'get',
    params: data
  })
}
// 获取模板列表
export function GetTemplateExcelList(data) {
  return request({
    url: 'NcReportTemplate/GetTemplateExcelList',
    method: 'get',
    params: data
  })
}

// 采购发票审批操作
export function ApprovalInvoice(data) {
  return request({
    url: 'Purchase/ApprovalInvoice',
    method: 'post',
    data: data
  })
}

// 红人发票审批操作
export function ApprovalInvoiceRequest(data) {
  return request({
    url: 'Settlement/ApprovalInvoiceRequest',
    method: 'post',
    data: data
  })
}

// 采购发票作废
export function RemoveInvoice(data) {
  return request({
    url: 'Purchase/RemoveInvoice',
    method: 'post',
    data: data
  })
}

// 生成账单步骤列表的接口
export function GetBillCreateStepInfo(data) {
  return request({
    url: 'Settlement/GetBillCreateStepInfo',
    method: 'get',
    params: data
  })
}

// 更新状态接口
export function UpdateCreateStep(data) {
  return request({
    url: 'Settlement/UpdateCreateStep',
    method: 'post',
    data: data
  })
}
// 获取汇率接口
export function GetCurrencyRateByShopNo(data) {
  return request({
    url: 'Settlement/GetCurrencyRateByShopNo',
    method: 'get',
    params: data
  })
}

/**
 *  补偿机制订单
 *  liujiang
 */

// 获取nc推送，没有结算的订单
export function GetNcPushAndNotSettlementOrder(data) {
  return request({
    url: 'Settlement/GetNcPushAndNotSettlementOrder',
    method: 'get',
    params: data
  })
}

// 已发货未结算订单
export function GetStockoutButNotSettlementOrder(data) {
  return request({
    url: 'Settlement/GetStockoutButNotSettlementOrder',
    method: 'get',
    params: data
  })
}

// 已发货未结算订单导出
export function ExportStockoutButNotSettlementOrder(data) {
  return request({
    url: 'Settlement/ExportStockoutButNotSettlementOrder',
    method: 'get',
    params: data
  })
}

// 强制加入到下月结算
export function ForceJoinNextMonthSettlement(data) {
  return request({
    url: 'Settlement/ForceJoinNextMonthSettlement',
    method: 'post',
    data: data
  })
}

// 查询补偿机制订单列表
export function GetCompensateOrderModel(data) {
  return request({
    url: 'Settlement/GetCompensateOrderModel',
    method: 'get',
    params: data
  })
}

// 取消加入到下月结算
export function CancleForceSettlement(data) {
  return request({
    url: 'Settlement/CancleForceSettlement',
    method: 'post',
    data: data
  })
}

//  nc推送未结算导出
export function ExportNcPushAndNotSettlementOrder(data) {
  return request({
    url: 'Settlement/ExportNcPushAndNotSettlementOrder',
    method: 'get',
    params: data
  })
}

//  补偿机制导出接口
export function ExportGetCompensateOrder(data) {
  return request({
    url: 'Settlement/ExportGetCompensateOrder',
    method: 'get',
    params: data
  })
}

// 反确认最终版本
export function BackConfirmFinalVersion(data) {
  return request({
    url: 'Settlement/BackConfirmFinalVersion',
    method: 'post',
    data: data
  })
}

// 同步账期
export function SpecimenSettlementSync(data) {
  return request({
    url: 'Settlement/SpecimenSettlementSync',
    method: 'get',
    params: data
  })
}

// 发送账单 获取
export function GetSendEmailInfo(data) {
  return request({
    url: 'Settlement/GetSendEmailInfo',
    method: 'get',
    params: data
  })
}
// 导出
export function ExportMonthlySettlement4Cshop(data) {
  return request({
    url: 'Settlement/ExportMonthlySettlement4Cshop',
    method: 'get',
    params: data
  })
}

// 发送账单
export function SendKolSettlementEmail(data) {
  return request({
    url: 'Settlement/SendKolSettlementEmail',
    method: 'post',
    data
  })
}

/**
 * @description: 备用金
 * @time  2022/01/17
 * @author: {liujiang}
 */

// 导入申请
export function ImportPettyCashApply(data) {
  return request({
    url: 'nc/PettyCash/ImportPettyCashApply',
    method: 'post',
    data
  })
}

// 导入核销
export function ImportPettyCashWriteOff(data) {
  return request({
    url: 'nc/PettyCash/ImportPettyCashWriteOff',
    method: 'post',
    data
  })
}

// 备用金汇总
export function GetPettyCashSummary(data) {
  return request({
    url: 'nc/PettyCash/GetPettyCashSummary',
    method: 'get',
    params: data
  })
}

// 备用金明细
export function GetPettyCashDetail(data) {
  return request({
    url: 'nc/PettyCash/GetPettyCashDetail',
    method: 'get',
    params: data
  })
}

// 运费挂账明细
export function FreightChargeDetails(data) {
  return request({
    url: 'nc/FreightCharge/GetFreightChargeDetails/FreightChargeDetails',
    method: 'get',
    params: data
  })
}
// 查询退货处置list
export function QueryReturnDisposal(data) {
  return request({
    url: 'NcProcess/QueryReturnDisposal',
    method: 'get',
    params: data
  })
}
// 生成应收单
export function CreateMaterialRecOrder(data) {
  return request({
    url: 'NcProcess/CreateMaterialRecOrder',
    method: 'post',
    data
  })
}
// 推送应收单
export function PushMaterialRecOrder(data) {
  return request({
    url: 'NcProcess/PushMaterialRecOrder',
    method: 'post',
    data
  })
}
// 推送材料出库单
export function PushMaterialOutOrder(data) {
  return request({
    url: 'NcProcess/PushMaterialOutOrder',
    method: 'post',
    data
  })
}
// 生成材料出库单
export function CreateMaterialOutOrder(data) {
  return request({
    url: 'NcProcess/CreateMaterialOutOrder',
    method: 'post',
    data
  })
}
// 应收单打包
export function MaterialRecOrderPackage(data) {
  return request({
    url: 'NcProcess/MaterialRecOrderPackage',
    method: 'post',
    data
  })
}

// 退货处置导出
export function ExportExcel(data) {
  return request({
    url: 'NcProcess/ExportExcel',
    method: 'get',
    params: data
  })
}

/**
 *
 * @description  分销开票
 * @date   2022/08/12
 */
//  分销开票-新增发票
export function FXAddInvoiceToCustomer(data) {
  return request({
    url: 'ManualOrder/FXAddInvoiceToCustomer',
    method: 'post',
    data
  })
}

// 分销订单校验
export function CheckFXTradeStatus(data) {
  return request({
    url: 'ManualOrder/CheckFXTradeStatusForInvoice',
    method: 'post',
    data
  })
}

// 红冲发票
export function RedFXInvoice(data) {
  return request({
    url: 'ManualOrder/RedFXInvoice',
    method: 'post',
    data
  })
}

// 取消开票
export function CancleFXInvoice(data) {
  return request({
    url: 'ManualOrder/CancleFXInvoice',
    method: 'post',
    data
  })
}

// 线下发货应收计算-申请开票
export function AddOfflineOrderInvoice(data) {
  return request({
    url: 'InvoiceManagement/AddOfflineOrderInvoice',
    method: 'post',
    data
  })
}
// 获取发票详情
export function GetInvoiceDetails(data) {
  return request({
    url: 'InvoiceManagement/GetInvoiceDetails',
    method: 'get',
    params: data
  })
}

// 线下发货应收-开票前效验
export function CheckTradeStatus(data) {
  return request({
    url: 'InvoiceManagement/CheckTradeStatus',
    method: 'post',
    data
  })
}

// 线下发货应收计算-获取默认发票信息
export function GetInvoiceDefaultInfo(data) {
  return request({
    url: 'OfflineOrder/GetInvoiceDefaultInfo',
    method: 'get',
    params: data
  })
}

//  创建线下收款余额充值根据店铺确定收款方
export function GetUsCompanyIdByShop(data) {
  return request({
    url: 'RemitClaim/GetUsCompanyIdByShop',
    method: 'get',
    params: data
  })
}

// 申请线下开票（业务人员操作）/取消线下开票（财务人员操作）
export function ChangeInvoiceOptions(data) {
  return request({
    url: '/ManualOrder/ChangeInvoiceOptions',
    method: 'post',
    data: data
  })
}

// 余额列表
export function GetPageList(data) {
  return request({
    url: '/nc/Query/GetPageList',
    method: 'post',
    data: data
  })
}
// 余额--导出
export function ExportList(data) {
  return request({
    url: '/nc/Query/ExportList',
    method: 'post',
    data: data
  })
}
//  获取分销单签收明细 (Auth)
export function GetDepositDetailsOrderList(data) {
  return request({
    url: '/nc/DepositDetails/GetDepositDetailsOrderList/List',
    method: 'get',
    params: data
  })
}

// 对账单列表导出
export function ExportStatementsList(data) {
  return request({
    url: 'maple/MapleStatement/ExportStatementsList',
    isStringfy: true,
    method: 'get',
    params: data
  })
}

// 费用扣款明细
export function GetCreditNoteList(data) {
  return request({
    url: 'maple/MapleStatement/GetCreditNoteList',
    method: 'get',
    params: data
  })
}

// 委外结算单详情
export function GetStatementDetailByStatementId(data) {
  return request({
    url: 'maple/MapleStatement/GetStatementDetailByStatementId',
    method: 'get',
    params: data
  })
}

// 委外结算单详情对账单明细里的列表页
export function GetStatemetDetailStockInData(data) {
  return request({
    url: 'maple/MapleStatement/GetStatementDetailStockInDataByStatemetnId',
    method: 'get',
    params: data
  })
}

// 信用票查询列表
export function SelectCreditNote(data) {
  return request({
    url: 'maple/MapleStatement/SelectCreditNote',
    method: 'get',
    params: data,
    isStringfy: true
  })
}

// 委外入库结算明细入库单列表
export function SelectStockInDetail(data) {
  return request({
    url: 'maple/MapleStatement/SelectStockInDetail',
    isStringfy: true,
    method: 'get',
    params: data
  })
}

// 委外结算单列表
export function StatementsList(data) {
  return request({
    url: 'maple/MapleStatement/StatementsList',
    method: 'get',
    isStringfy: true,
    params: data
  })
}

// 保存（ 更新）对账单
export function MapleStatementSave(data) {
  return request({
    url: 'maple/MapleStatement/Save',
    method: 'post',
    data: data
  })
}

export function GetStatementDetailStockOutDataByStatemetnId(data) {
  return request({
    url: 'maple/MapleStatement/GetStatementDetailStockOutDataByStatemetnId',
    method: 'get',
    params: data
  })
}

// 电子回单查询接口
export function GetElecBankReceipt(data) {
  return request({
    url: 'tms/Query/GetList',
    method: 'post',
    data: data
  })
}

// 集团库存看板
export function InventoryBoard(data, responseType) {
  return request({
    url: 'nc/NcAssetImpairment/InventoryBoard',
    method: 'post',
    responseType: responseType,
    data: data
  })
}

// 风险库存看板
export function InventoryBoardBrandDetail(data, responseType) {
  return request({
    url: 'nc/NcAssetImpairment/InventoryBoardBrandDetail',
    method: 'post',
    responseType: responseType,
    data: data
  })
}

// 库存仓库分布看板
export function InventoryBoardWarehouse(data, responseType) {
  return request({
    url: 'nc/NcAssetImpairment/InventoryBoardWarehouse',
    method: 'post',
    responseType: responseType,
    data: data
  })
}

// 库存看板

export function InventoryBoardWarehouseSummary(data, responseType) {
  return request({
    url: 'nc/NcAssetImpairment/InventoryBoardWarehouseSummary',
    method: 'post',
    responseType: responseType,
    data: data
  })
}
// <--------------------------费用申请单

// 获取费用申请单引用数据--明细
export function GetExpenseApplyReferenceData(data) {
  return request({
    url: 'celeb/PlateformRecharge/GetExpenseApplyReferenceData',
    method: 'get',
    params: data
  })
}

// 获取费用申请单付款单数据--详情
export function GetExpenseApplyPayment(data) {
  return request({
    url: 'celeb/PlateformRecharge/GetExpenseApplyPayment',
    method: 'get',
    params: data
  })
}

// 新建付款单-保存
export function SavePayment(data) {
  return request({
    url: 'tms/ErpaPaymentRequest/SavePayment',
    method: 'post',
    data: data
  })
}
export function GetTmsBusinessClassification(data) {
  return request({
    url: 'nc/TmsBusinessClassify/GetTmsBusinessClassification',
    method: 'get',
    params: data
  })
}

// 启禁用
export function Enable(data) {
  return request({
    url: 'nc/TmsClaimRule/Enable',
    method: 'post',
    data: data
  })
}

// 获取认领明细--流水认领
export function GetClaimDetails(data) {
  return request({
    url: 'nc/TmsIncomeClaim/GetClaimDetails',
    method: 'get',
    params: data
  })
}

// 流水认领--认领详情
export function Claim(data) {
  return request({
    url: 'nc/TmsIncomeClaim/Claim',
    method: 'get',
    params: data
  })
}

// 认领
export function ClaimSave(data) {
  return request({
    url: 'nc/TmsIncomeClaim/ClaimSave',
    method: 'post',
    data: data
  })
}

// 批量认领
export function BatchClaimSave(data) {
  return request({
    url: 'nc/TmsIncomeClaim/BatchClaimSave',
    method: 'post',
    data: data
  })
}

// 流水认领--获取户名/开户行数据源
export function GetDistinctData(data) {
  return request({
    url: 'nc/TmsIncomeClaim/GetDistinctData',
    method: 'get',
    params: data
  })
}

// 根据款项获取必填字段和每个字段对应的下拉数据源code_type
export function GetRequiredFields(data) {
  return request({
    url: 'nc/TmsIncomeClaim/GetRequiredFields',
    method: 'get',
    params: data
  })
}

// 根据业务类型获取款项
export function GetPaymentItems(data) {
  return request({
    url: 'nc/TmsIncomeClaim/GetPaymentItems',
    method: 'post',
    data: data
  })
}

// tuisnc
export function PushOrderToNc(data) {
  return request({
    url: 'nc/TmsIncomeClaim/PushOrderToNc',
    method: 'post',
    data: data
  })
}

// 批量删除付款流水数据
export function BatchReceivablesDelete(data) {
  return request({
    url: 'nc/TmsIncomeClaim/BatchReceivablesDelete',
    method: 'post',
    data: data
  })
}

// 刷新流水
export function SyncBankToReceivableById(data) {
  return request({
    url: 'tms/Bank/SyncBankToReceivableById',
    method: 'post',
    data: data
  })
}

// 推送税费账单 (Auth) /api/nc/TaxHandler/PushBillTaxData
export function PushBillTaxData(data) {
  return request({
    url: 'nc/TaxHandler/PushBillTaxData',
    method: 'post',
    data: data
  })
}

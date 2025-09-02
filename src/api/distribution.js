// 分销管理
import request from '@/utils/request'
// 获取所有下拉框的数据
export function GetOptionGroup(data) {
  return request({
    url: 'FXAnalysis/GetOptionGroup',
    method: 'get',
    params: data
  })
}
// 获取客户分销一览请求接口
export function GetSellerListByCondition(data) {
  return request({
    url: 'FXAnalysis/GetSellerListByCondition',
    method: 'get',
    params: data
  })
}
// 编辑保存的接口
export function SaveSeller(data) {
  return request({
    url: 'FXAnalysis/SaveSeller',
    method: 'post',
    data: data
  })
}
// 绑定代发点击提交
export function BingdingDFShop(data) {
  return request({
    url: 'FXAnalysis/BingdingDFShop',
    method: 'post',
    data: data
  })
}
// 导出(Get):ExportSeller
export function ExportSeller(data) {
  return request({
    url: 'FXAnalysis/ExportSeller',
    method: 'get',
    params: data
  })
}
// 详细中联系方式列表
export function GetReceiverListBySeller(data) {
  return request({
    url: 'FXAnalysis/GetReceiverListBySeller',
    method: 'get',
    params: data
  })
}
// 详细中已购品牌列表
export function GetBuyBrandListBySeller(data) {
  return request({
    url: 'FXAnalysis/GetBuyBrandListBySeller',
    method: 'get',
    params: data
  })
}
// 未购总代品牌列表
export function GetUnBuyBrandListBySeller(data) {
  return request({
    url: 'FXAnalysis/GetUnBuyBrandListBySeller',
    method: 'get',
    params: data
  })
}
// 列表查看月代发数量
export function GetHistoryCountListByCondition(data) {
  return request({
    url: 'FXAnalysis/GetHistoryCountListByCondition',
    method: 'get',
    params: data
  })
}
// 发票一览
export function GetApplicateInvoice(data) {
  return request({
    url: 'FXAnalysis/GetApplicateInvoice',
    method: 'get',
    params: data
  })
}
// 分销客户一览的新增功能
export function AddSeller(data) {
  return request({
    url: 'FXAnalysis/AddSeller',
    method: 'post',
    data: data
  })
}

// 新增编辑发票信息
export function EditInvoiceMessage(data) {
  return request({
    url: 'FXAnalysis/EditInvoiceMessage',
    method: 'post',
    data: data
  })
}

// 删除发票信息
export function DeleteInvoiceMessage(data) {
  return request({
    url: 'FXAnalysis/DeleteInvoiceMessage',
    method: 'post',
    data: data
  })
}

// 查询网名下的发票list
export function GetInvoiceMessage(data) {
  return request({
    url: 'FXAnalysis/GetInvoiceMessage',
    method: 'get',
    params: data
  })
}

// 单位名称
export function GetCompanyName(data) {
  return request({
    url: 'FXAnalysis/GetCompanyName',
    method: 'get',
    params: data
  })
}

// 收件人电话
export function GetReceiverPhone(data) {
  return request({
    url: 'FXAnalysis/GetReceiverPhone',
    method: 'get',
    params: data
  })
}

// 账户名称
export function GetAccountName(data) {
  return request({
    url: 'FXAnalysis/GetAccountName',
    method: 'get',
    params: data
  })
}

// 发票申请
export function ApplicateInvoice(data) {
  return request({
    url: 'FXAnalysis/ApplicateInvoice',
    method: 'post',
    data: data
  })
}

// 新增开票信息
export function AddInvoceMessage(data) {
  return request({
    url: 'FXAnalysis/AddInvoceMessage',
    method: 'post',
    data: data
  })
}

// 删除开票申请
export function DeleteApplyInvoiceMessage(data) {
  return request({
    url: 'FXAnalysis/DeleteApplyInvoiceMessage',
    method: 'post',
    data: data
  })
}

// 店铺名称
export function GetShopName(data) {
  return request({
    url: 'FXAnalysis/GetShopName',
    method: 'get',
    params: data
  })
}

// 申请人
export function GetApplyUser(data) {
  return request({
    url: 'FXAnalysis/GetApplyUser',
    method: 'get',
    params: data
  })
}

// 催票
export function CuiSendMessageToUser(data) {
  return request({
    url: 'FXAnalysis/CuiSendMessageToUser',
    method: 'get',
    params: data
  })
}

// 驳回
export function SetRejectInvoiceStatus(data) {
  return request({
    url: 'FXAnalysis/SetRejectInvoiceStatus',
    method: 'post',
    data: data
  })
}

// 设置已开票
export function OpenSendMessageToUser(data) {
  return request({
    url: 'FXAnalysis/OpenSendMessageToUser',
    method: 'post',
    data: data
  })
}

// 已取(已确认)
export function GetSendMessageToUser(data) {
  return request({
    url: 'FXAnalysis/GetSendMessageToUser',
    method: 'post',
    data: data
  })
}

// 寄快递
export function MailInvoice(data) {
  return request({
    url: 'FXAnalysis/MailInvoice',
    method: 'post',
    data: data
  })
}
// 公司维护信息
// 查询公司
export function GetCompanyList(data) {
  return request({
    url: 'FinancialProcess/GetCompanyList',
    method: 'get',
    params: data
  })
}
// 新增编辑保存公司
export function SaveCompany(data) {
  return request({
    url: 'FinancialProcess/SaveCompany',
    method: 'post',
    data: data
  })
}
// 删除公司信息
export function DeleteCompany(data) {
  return request({
    url: 'FinancialProcess/DeleteCompany',
    method: 'post',
    data: data
  })
}
// 编辑分销信息
export function EditSeller(data) {
  return request({
    url: 'FXAnalysis/EditSeller',
    method: 'post',
    data: data
  })
}

// 分销信息审核
export function AuditFXMerchant(data) {
  return request({
    url: 'FXAnalysis/AuditFXMerchant',
    method: 'post',
    data: data
  })
}

// 业务员下拉框
export function GetSalemanDropList(data) {
  return request({
    url: 'FXAchievement/GetSalemanDropList',
    method: 'get',
    params: data
  })
}

// 新增全部大客户下拉框
export function GetAllCustomerDropList(data) {
  return request({
    url: 'FXAchievement/GetAllCustomerDropList',
    method: 'get',
    params: data
  })
}

// 编辑全部大客户下拉框
export function GetAllCustomerDropListForSellerShop(data) {
  return request({
    url: 'FXAchievement/GetAllCustomerDropListForSellerShop',
    method: 'get',
    params: data
  })
}

// 新增大客户信息
export function EditCustomerRelation(data) {
  return request({
    url: 'FXAchievement/EditCustomerRelation',
    method: 'post',
    data: data
  })
}
// 编辑大客户信息
export function EditCustomerRelationForSellerShop(data) {
  return request({
    url: 'FXAchievement/EditCustomerRelationForSellerShop',
    method: 'post',
    data: data
  })
}

// 删除大客户信息
export function DeleteCustomerRelationForSellerShop(data) {
  return request({
    url: 'FXAchievement/DeleteCustomerRelationForSellerShop',
    method: 'post',
    data: data
  })
}

// 校验合同是否存在
export function IsContractNoValid(data) {
  return request({
    url: 'FXAnalysis/IsContractNoValid?contract_no=' + data.contract_no,
    method: 'post',
  })
}

// 大客户销售统计
export function GetCustomerSalesStatistics(data) {
  return request({
    url: 'FXAchievement/GetCustomerSalesStatistics',
    method: 'get',
    params: data
  })
}

// 大客户月订单量详情
export function GetCustomerMonthlyTrade(data) {
  return request({
    url: 'FXAchievement/GetCustomerMonthlyTrade',
    method: 'get',
    params: data
  })
}

// 大客户月订单详情-按品牌划分
export function GetCustomerMonthlyTradeGroupByBrand(data) {
  return request({
    url: 'FXAchievement/GetCustomerMonthlyTradeGroupByBrand',
    method: 'get',
    params: data
  })
}

// 业务员销售统计
export function GetSalesmanSalesStatistics(data) {
  return request({
    url: 'FXAchievement/GetSalesmanSalesStatistics',
    method: 'get',
    params: data
  })
}

// 业务员订单量详情
export function GetSalesmanMonthlyTrade(data) {
  return request({
    url: 'FXAchievement/GetSalesmanMonthlyTrade',
    method: 'get',
    params: data
  })
}

// 业务员订单详情-按品牌划分
export function GetSalesmanMonthlyTradeGroupByBrand(data) {
  return request({
    url: 'FXAchievement/GetSalesmanMonthlyTradeGroupByBrand',
    method: 'get',
    params: data
  })
}


// 获取品牌销售额
export function getBrandSalesList(data) {
  data.isCancelRequest = 1;
  return request({
    url: 'backCommission/getBrandSalesList',
    method: 'get',
    params: data,
  })
}

// 品牌销售额以sku/店铺查询详情
export function getOneSalesSkuDetailList(data) {
  data.isCancelRequest = 1;
  return request({
    url: 'backCommission/getOneSalesSkuDetailList',
    method: 'get',
    params: data,
  })
}

// 品牌销售额以商品明细查询详情
export function getOneSalesDetailList(data) {
  return request({
    url: 'backCommission/getOneSalesDetailList',
    method: 'get',
    params: data
  })
}
// 分销平台客户一览首次下单sku
export function GetEarliestGoodsListBySeller(data) {
  return request({
    url: 'FXAnalysis/GetEarliestGoodsListBySeller',
    method: 'get',
    params: data
  })
}
// 分销客户一览的查看详情
export function GetGoodsListByTradeno(data) {
  return request({
    url: 'FXAnalysis/GetGoodsListByTradeno',
    method: 'get',
    params: data
  })
}
//!活动设置列表查询
export function GetActivityList(data) {
  return request({
    url: 'SalesActivity/GetActivityList',
    method: 'get',
    params: data
  })
}

// 活动对象
export function GetActivityDetail(data) {
  return request({
    url: 'SalesActivity/GetActivityDetail',
    method: 'get',
    params: data
  })
}

//!创建人下拉框列表
export function GetActivityCreaUserList(data) {
  return request({
    url: 'SalesActivity/GetActivityCreaUserList',
    method: 'get',
    params: data
  })
}

//!活动价商品展示列表
export function GetActivityPriceList(data) {
  return request({
    url: 'SalesActivity/GetActivityPriceList',
    method: 'get',
    params: data
  })
}

//!活动状态接口
export function GetActivityStateList(data) {
  return request({
    url: 'SalesActivity/GetActivityStateList',
    method: 'get',
    params: data
  })
}

// 活动对象
export function GetActivityObjectList(data) {
  return request({
    url: 'SalesActivity/GetActivityObjectList',
    method: 'get',
    params: data
  })
}
// 获取活动店铺

// 店铺下拉列表
export function GetActivityShopList(data) {
  return request({
    url: 'SalesActivity/GetActivityShopList',
    method: 'get',
    params: data
  })
}
// 活动类型下拉接口
export function GetActivityTypeList(data) {
  return request({
    url: 'SalesActivity/GetActivityTypeList',
    method: 'get',
    params: data
  })
}

// 活动商品选择列表
export function GetProductList(data) {
  return request({
    url: 'SalesActivity/GetProductList',
    method: 'post',
    data: data
  })
}

// 设置修改的状态提交审核等
export function SubmitActivityState(data) {
  return request({
    url: 'SalesActivity/SubmitActivityState',
    method: 'post',
    data: data
  })
}
// 客户列表
export function GetSellerAddressFillTable(data) {
  return request({
    url: 'SellerAddress/GetSellerAddressFillTable',
    method: 'get',
    params: data
  })
}
// 客户保存
export function SaveSellerAddressInfo(data) {
  return request({
    url: 'SellerAddress/SaveSellerAddressInfo',
    method: 'post',
    data: data
  })
}

// 保存草稿
export function SaveDraft(data) {
  return request({
    url: 'SalesActivity/SaveDraft',
    method: 'post',
    data: data
  })
}
// 客户校验
export function CheckSellerName(data) {
  return request({
    url: 'SellerAddress/CheckSellerName',
    method: 'get',
    params: data
  })
}

// 自动财审客审列表
export function GetFinancialAuditOrderList(data) {
  return request({
    url: 'WdtFinancialAudit/GetFinancialAuditOrderList',
    method: 'get',
    params: data
  })
}

// 分销下单 活动设置列表 创建活动时 导入商品
export function ImportActivityGoodsExcel(data) {
  return request({
    url: 'SalesActivity/ImportActivityGoodsExcel',
    method: 'post',
    data: data
  })
}




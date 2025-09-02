// 系统管理

import request from '@/utils/request'
// 获取出入库查漏
export function GetWareHouseGoodsStockList(data) {
  return request({
    url: 'GoodsStock/GetWareHouseGoodsStockList',
    method: 'get',
    params: data
  })
}
// 获取出入库查漏详情
export function GetStockDetailList(data) {
  return request({
    url: 'GoodsStock/GetStockDetailList',
    method: 'get',
    params: data
  })
}
// 分析异常原因
export function QueryDiffCause(data) {
  return request({
    url: 'GoodsStock/QueryDiffCause',
    method: 'get',
    params: data
  })
}
// 结算账单列表
export function QueryBizReceivableList(data) {
  return request({
    url: 'BizReceivable/QueryBizReceivableList',
    method: 'get',
    params: data
  })
}
// 结算账单详情
export function QueryBizReceivableDetail(data) {
  return request({
    url: 'BizReceivable/QueryBizReceivableDetail',
    method: 'get',
    params: data
  })
}
// 结算账单详情
export function QueryBizAlipayDetail(data) {
  return request({
    url: 'BizReceivable/QueryBizAlipayDetail',
    method: 'get',
    params: data
  })
}

// 结算账单详情
export function QueryBizRefundDetail(data) {
  return request({
    url: 'BizReceivable/QueryBizRefundDetail',
    method: 'get',
    params: data
  })
}
// 保存打标ReOrder
export function ReOrder(data) {
  return request({
    url: 'ErpaBase/ReOrder',
    method: 'post',
    data: data
  })
}
// 对单个订单打标
export function MarkForSingleTrade(data) {
  return request({
    url: 'TradeLabel/MarkForSingleTrade',
    method: 'post',
    data: data
  })
}
// 对页面查询接口
export function GetMarkOrderInfoByCondition(data) {
  return request({
    url: 'TradeLabel/GetMarkOrderInfoByCondition',
    method: 'post',
    data: data
  })
}
// 批量打标
export function MarkForBatch(data) {
  return request({
    url: 'TradeLabel/MarkForBatch',
    method: 'post',
    data: data
  })
}

// 查询库存台账
export function GetInventoryLedgerList(data) {
  return request({
    url: 'InventoryLedger/GetInventoryLedgerList',
    method: 'get',
    params: data
  })
}
// 提交备注
export function MemoChangeInventorySync(data) {
  return request({
    url: 'InventoryLedger/MemoChangeInventorySync',
    method: 'post',
    data: data
  })
}
// 查询库存台账
export function GetStockChangeHistory(data) {
  return request({
    url: 'InventoryLedger/GetStockChangeHistory',
    method: 'get',
    params: data
  })
}
// 查询库存台账
export function GetNcStockInit(data) {
  return request({
    url: 'InventoryLedger/GetNcStockInit',
    method: 'get',
    params: data
  })
}
// 查询库存台账
export function GetNcStock(data) {
  return request({
    url: 'InventoryLedger/GetNcStock',
    method: 'get',
    params: data
  })
}
// 查询库存台账
export function GetPostData(data) {
  return request({
    url: 'InventoryLedger/GetPostData',
    method: 'get',
    params: data
  })
}

// 查询中台库存台账
export function Getoakstockinfo(data) {
  return request({
    url: 'StockChangeHistory/Getoakstockinfo',
    method: 'get',
    params: data
  })
}
// 查询中台库存台账明细
export function Getwdtstockinfodetail(data) {
  return request({
    url: 'StockChangeHistory/Getwdtstockinfodetail',
    method: 'get',
    params: data
  })
}
// 查询中台库存台账明细对比
export function GetCompareSkuAndWdtData(data) {
  return request({
    url: 'StockChangeHistory/GetCompareSkuAndWdtData',
    method: 'get',
    params: data
  })
}
// 中台库存台账明细对比导入
export function UploadCompareSkuFile(data) {
  return request({
    url: 'StockChangeHistory/UploadCompareSkuFile',
    method: 'post',
    data: data
  })
}
// 中台库存台账明细对比处理
export function HandleStock(data) {
  return request({
    url: 'StockChangeHistory/HandleStock',
    method: 'post',
    data: data
  })
}
// 旺店通台账与中台台账对比
export function GetOakWdtStockList(data) {
  return request({
    url: 'StockChangeHistory/GetOakWdtStockList',
    method: 'get',
    params: data
  })
}
// 刷新台账对比列表
export function RefreshOakStockChange(data) {
  return request({
    url: 'StockChangeHistory/RefreshOakStockChange',
    method: 'post',
    data: data
  })
}

// 查询日账单
export function GetDailyBillList(data) {
  return request({
    url: 'DailyBillUpload/GetDailyBillList',
    method: 'get',
    params: data
  })
}

// NC先验数据一览
export function NcPriorDataList(data) {
  return request({
    url: 'NcPriorDataList/GetNcPriorData',
    method: 'get',
    params: data
  })
}
// 查询单据信息列表
export function SearchPostDataInfo(data) {
  return request({
    url: 'PostData/SearchPostDataInfo',
    method: 'get',
    params: data
  })
}

// NC先验数据一览 客商下拉框
export function GetCustomer(data) {
  return request({
    url: 'NcPriorDataList/GetCustomer',
    method: 'get',
    params: data
  })
}
// 查询单据信息详情
export function SearchPostDataDetailInfoByPostDataId(data) {
  return request({
    url: 'PostData/SearchPostDataDetailInfoByPostDataId',
    method: 'get',
    params: data
  })
}
// 根据单据号显示追溯信息
export function TtraceBackInfoByPostDataId(data) {
  return request({
    url: 'PostData/TtraceBackInfoByPostDataId',
    method: 'get',
    params: data
  })
}
// NC先验数据一览 渠道下拉框
export function GetSalesChannel(data) {
  return request({
    url: 'NcPriorDataList/GetSalesChannel',
    method: 'get',
    params: data
  })
}
// 出库单类型：根据单据号显示"合并前明细订单"
export function SearchUnpackPostDataInfoByPostDataId(data) {
  return request({
    url: 'PostData/SearchUnpackPostDataInfoByPostDataId',
    method: 'get',
    params: data
  })
}

// 查询系统健康接口列表
export function GetSystemHealthApiList(data) {
  return request({
    url: 'SystemHealth/GetSystemHealthApiList',
    method: 'get',
    params: data
  })
}

// 返回相应的接口信息
export function GetSystemHealthStatus(data) {
  return request({
    url: 'SystemHealth/GetSystemHealthStatus',
    method: 'get',
    params: data
  })
}
// 返回旺店通和保宏差异
export function GetWdtInventory(data) {
  return request({
    url: 'WdtInventoryAccount/GetWdtInventory',
    method: 'get',
    params: data
  })
}
// 系统日志查看
export function GetLogDataList(data) {
  return request({
    url: 'SystemLogHealth/GetLogDataList',
    method: 'get',
    params: data
  })
}
// 加入问题列表
export function AddProblem(data) {
  return request({
    url: 'SystemLogHealth/AddProblem',
    method: 'post',
    data: data
  })
}
// 批量修改状态
export function ModifySystemLogStatus(data) {
  return request({
    url: 'SystemLogHealth/ModifySystemLogStatus',
    method: 'post',
    data: data
  })
}
// 系统查询
export function GetSystemProblemDataList(data) {
  return request({
    url: 'SystemProblem/GetSystemProblemDataList',
    method: 'get',
    params: data
  })
}
// 新增
export function AddSystemProblem(data) {
  return request({
    url: 'SystemProblem/AddSystemProblem',
    method: 'post',
    data: data
  })
}
// 修改
export function ModifySystemProblem(data) {
  return request({
    url: 'SystemProblem/ModifySystemProblem',
    method: 'post',
    data: data
  })
}
// 评论
export function GetDetail(data) {
  return request({
    url: 'SystemProblem/GetDetail',
    method: 'get',
    params: data
  })
}
// 发表评论
export function AddSysComment(data) {
  return request({
    url: 'SystemProblem/AddSysComment',
    method: 'post',
    data: data
  })
}
// 回复评论
export function ReplyComment(data) {
  return request({
    url: 'SystemProblem/ReplyComment',
    method: 'post',
    data: data
  })
}

// 监控api耗时
export function GetApiTimeConsumList(data) {
  return request({
    url: 'SystemTimeConsuming/GetApiTimeConsumList',
    method: 'get',
    params: data
  })
}
// 监控Job耗时
export function GetJobTimeConsumList(data) {
  return request({
    url: 'SystemTimeConsuming/GetJobTimeConsumList',
    method: 'get',
    params: data
  })
}
// 监控Task耗时
export function GetTaskTimeConsumList(data) {
  return request({
    url: 'SystemTimeConsuming/GetTaskTimeConsumList',
    method: 'get',
    params: data
  })
}
// 查询C店账单类型列表
export function GetBillDataList(data) {
  return request({
    url: 'BillDataRules/GetBillDataList',
    method: 'get',
    params: data
  })
}

// 查询C店账单类型对应明细关系
export function GetBillDataListById(data) {
  return request({
    url: 'BillDataRules/GetBillDataListById',
    method: 'get',
    params: data
  })
}
// 删除
export function DeleteBillData(data) {
  return request({
    url: 'BillDataRules/DeleteBillData',
    method: 'post',
    data: data
  })
}
// 新增
export function AddBillData(data) {
  return request({
    url: 'BillDataRules/AddBillData',
    method: 'post',
    data: data
  })
}
// 修改
export function UpdateBillData(data) {
  return request({
    url: 'BillDataRules/UpdateBillData',
    method: 'post',
    data: data
  })
}
// 获取指标数量
export function GetIndicators(data) {
  return request({
    url: 'SystemHealth/GetIndicators',
    method: 'get',
    params: data
  })
}
// 指标修改
export function UpdateIndicators(data) {
  return request({
    url: 'SystemHealth/UpdateIndicators',
    method: 'post',
    data: data
  })
}
// 同步基础类型数据
export function SyncERPABaseByCodeType(data) {
  return request({
    url: 'SystemSync/SyncERPABaseByCodeType',
    method: 'post',
    data: data
  })
}
// 调用限流设置列表
export function GetConnectRequestLimitList(data) {
  return request({
    url: 'ConnectRequest/GetConnectRequestLimitList',
    method: 'get',
    params: data
  })
}

// 删除
export function DeleteConnectRequestLimitData(data) {
  return request({
    url: 'ConnectRequest/DeleteConnectRequestLimitData',
    method: 'post',
    data: data
  })
}

// 重置
export function ResetConnectRequestLimitData(data) {
  return request({
    url: 'ConnectRequest/ResetConnectRequestLimitData',
    method: 'post',
    data: data
  })
}

// 保存
export function UpdateConnectRequestLimitData(data) {
  return request({
    url: 'ConnectRequest/UpdateConnectRequestLimitData',
    method: 'post',
    data: data
  })
}

// 查看明细
export function GetConnectRequestLimitSingleData(data) {
  return request({
    url: 'ConnectRequest/GetConnectRequestLimitSingleData',
    method: 'get',
    params: data
  })
}

// 上传
export function NcBillImport(data) {
  return request({
    url: 'NcPriorDataList/NcBillImport',
    method: 'post',
    data: data
  })
}

// 查询数据类型
export function GetTaskBaseDataList(data) {
  return request({
    url: 'MeatMachineTask/GetTaskBaseDataList',
    method: 'get',
    params: data
  })
}

// 重置 MeatMachineTask/ChangeTaskBaseDataTime?base_data_id=2
export function ChangeTaskBaseDataTime(data) {
  return request({
    url: 'MeatMachineTask/ChangeTaskBaseDataTime',
    method: 'post',
    data: data
  })
}
// 新增模板AddTemplates
export function AddTemplates(data) {
  return request({
    url: 'UploadTemplate/AddTemplates',
    method: 'post',
    data: data
  })
}
// 模板列表GetTemplateList
export function GetTemplateList(data) {
  return request({
    url: 'UploadTemplate/GetTemplateList',
    method: 'get',
    params: data
  })
}
// 根据模板id获取模板信息GET /api/UploadTemplate/GetTemplateByMaterialImport/
export function GetTaskBaseDataListId(data) {
  return request({
    url: 'UploadTemplate/GetTemplateByMaterialImport',
    method: 'get',
    params: data
  })
}
// 查看模板历史版本GetTemplateHistoryByid
export function GetTemplateHistoryById(data) {
  return request({
    url: 'UploadTemplate/GetTemplateHistoryById',
    method: 'get',
    params: data
  })
}
// 编辑模板信息EditTemplateInfo
export function EditTemplateInfo(data) {
  return request({
    url: 'UploadTemplate/EditTemplateInfo',
    method: 'post',
    data: data
  })
}
// 导入
export function UpdateTemplate(data) {
  return request({
    url: 'UploadTemplate/UpdateTemplate',
    method: 'post',
    data: data
  })
}

// 获取表头list
export function GetTitleByFunctionMethod(data) {
  return request({
    url: 'TitleManage/GetTitleByFunctionMethod',
    method: 'get',
    params: data
  })
}

// 同步表头
export function PostDevFromFangxing(data) {
  return request({
    url: 'TitleManage/PostDevFromFangxing',
    method: 'post',
    data
  })
}

// 获取开发库菜单List
export function GetDevMenu(data) {
  return request({
    url: 'MenuManage/GetDevMenu',
    method: 'get',
    params: data
  })
}

// 获取生产库菜单List
export function GetProductMenu(data) {
  return request({
    url: 'MenuManage/GetProductMenu',
    method: 'get',
    params: data
  })
}

// 同步菜单
export function SaveProduct(data) {
  return request({
    url: 'MenuManage/SaveProduct',
    method: 'post',
    data
  })
}

/**
 *  库存对比异常处理
 *  2021/10/28
 */

export function QueryDifferenceHistory(data) {
  return request({
    url: 'WdtStockQuery/QueryDifferenceHistory',
    method: 'get',
    params: data
  })
}

// 库存对比异常明细查询

export function QueryDifferenceHistoryDetails(data) {
  return request({
    url: 'WdtStockQuery/QueryDifferenceHistoryDetails',
    method: 'get',
    params: data
  })
}

// 处理申请状态
export function DealWithstatus(data) {
  return request({
    url: 'WdtStockQuery/Submit_DealWith_Details',
    method: 'post',
    data
  })
}

// 设置标记并刷新数据
export function SetSignAndRefreshData(data) {
  return request({
    url: 'nc/NcProcessList/SetSignAndRefreshData',
    method: 'post',
    data
  })
}
// nc手动调整应收单
// 推送
export function PostHandMadeData(data) {
  return request({
    url: 'NcReceivable/PostHandMadeData',
    method: 'post',
    data
  })
}

// 右键刷新
export function RefreshProcessDataById(data) {
  return request({
    url: 'nc/NcProcessList/RefreshProcessDataById',
    method: 'post',
    data
  })
}

// 打包
export function PackageDataByIds(data) {
  return request({
    url: 'NcReceivable/PackageDataByIds',
    method: 'post',
    data
  })
}

// 查询自定义配置字段信息
export function GetDataSource(data) {
  return request({
    url: 'DataSourceManage/GetDataSource',
    method: 'get',
    params: data
  })
}

// 同步自定义配置字段信息
export function PostDevCustomConfFromFangxing(data) {
  return request({
    url: 'DataSourceManage/PostDevFromFangxing',
    method: 'post',
    data
  })
}

// 查询数据源信息：
export function GetToolDataSource(data) {
  return request({
    url: 'DataSourceManage/GetToolDataSource',
    method: 'get',
    params: data
  })
}

// 同步自定义配置字段信息：
export function PostDevFromFangxingToolDataSource(data) {
  return request({
    url: 'DataSourceManage/PostDevFromFangxingToolDataSource',
    method: 'post',
    data
  })
}

// 同步自定义配置字段信息：
export function TargetValue(data) {
  return request({
    url: 'nc/IncomeExpenseTemplate/TargetValue',
    method: 'get',
    params: data
  })
}

// 字段名
export function IncomeConfigField(data) {
  return request({
    url: 'nc/IncomeExpenseTemplate/IncomeConfigField',
    method: 'get',
    params: data
  })
}

// 获取收支项目明细详情
export function GetSingleById(data) {
  return request({
    url: 'nc/IncomeExpenseTemplate/GetSingleById',
    method: 'get',
    params: data
  })
}

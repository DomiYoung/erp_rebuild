import request from '@/utils/request'

// 原始订单列表GET /api/QZOrder/QZOrderList
export function QZOrderList(data) {
  return request({
    url: 'QZOrder/QZOrderList',
    method: 'get',
    params: data
  })
}
// 订单导入
export function ImportOrderBao(data) {
  return request({
    url: 'QZOrder/ImportOrderBao',
    method: 'get',
    params: data
  })
}

// 批量删除

export function DeleteQzOrder(data) {
  return request({
    url: 'QZOrder/DeleteQzOrder',
    method: 'post',
    data: data
  })
}

// 清关身份证订单列表

export function GetOrderListByIdNo(data) {
  return request({
    url: 'OrderManager/GetOrderListByIdNo',
    method: 'get',
    params: data
  })
}
// 获取旺店通订单
export function GetOrderListBySearchCondition(data) {
  return request({
    url: 'OrderManager/GetOrderListBySearchCondition',
    method: 'get',
    params: data
  })
}
// 获取旺店通订单详情
export function GetOrderDetailList(data) {
  return request({
    url: 'OrderManager/GetOrderDetailList',
    method: 'get',
    params: data
  })
}
// 旺店通列表更新身份证
export function IndicateTradeDeclareIdNo(data) {
  return request({
    url: 'OrderManager/IndicateTradeDeclareIdNo',
    method: 'post',
    data: data
  })
}
// 旺店通列表根据订单号查历史身份证信息
export function GetCrmInfoByTrade(data) {
  return request({
    url: 'OrderManager/GetCrmInfoByTrade',
    method: 'get',
    params: data
  })
}
// 旺店通列表更新身份证
export function ReMatchIdWithTradeByTradeNo(data) {
  return request({
    url: 'OrderManager/ReMatchIdWithTradeByTradeNo',
    method: 'post',
    data: data
  })
}

// 保宏推送订单一览
export function GeBHtOrderList(data) {
  return request({
    url: 'BHOrder/GeBHtOrderList',
    method: 'get',
    params: data
  })
}

// 保宏推送订单一览-补发单补录
export function UpdateTradeNo(data) {
  return request({
    url: 'BHOrder/UpdateTradeNo',
    method: 'post',
    data: data
  })
}

// 转到待流转
export function GotoWaiting(data) {
  return request({
    url: 'BHOrder/GotoWaiting',
    method: 'post',
    data: data
  })
}

// 手动取消订单
export function BHOrderCancel(data) {
  return request({
    url: 'BHOrder/BHOrderCancel',
    method: 'post',
    data: data
  })
}

// 手动获取订单
export function AddOrdersManually(data) {
  return request({
    url: 'BHOrder/AddOrdersManually',
    method: 'post',
    data: data
  })
}

// 加入异常订单处理
export function BHOrderAddToException(data) {
  return request({
    url: 'BHOrder/BHOrderAddToException',
    method: 'post',
    data: data
  })
}
// 保税订单推送暂停/恢复
export function ControlBHOrderPushTask(data) {
  return request({
    url: 'BHOrder/ControlBHOrderPushTask',
    method: 'post',
    params: data
  })
}
// 获取保税订单任务的状态
export function GetCurrentBHOrderTaskStatus(data) {
  return request({
    url: 'BHOrder/GetCurrentBHOrderTaskStatus',
    method: 'get',
    params: data
  })
}
// 获取省市
export function GetMappingCity(data) {
  return request({
    url: 'BHOrder/GetMappingCity',
    method: 'get',
    params: data
  })
}

// 省市对照修改
export function UpdateRegionOfCity(data) {
  return request({
    url: 'BHOrder/UpdateRegionOfCity',
    method: 'post',
    data: data
  })
}

// 保宏操作记录
export function BHOrderAddExceptionRecord(data) {
  return request({
    url: 'BHOrder/BHOrderAddExceptionRecord',
    method: 'get',
    params: data
  })
}

// 仓库物流轨迹列表
export function GetBDTLogisticsTraceList(data) {
  return request({
    url: 'BHOrder/GetBDTLogisticsTraceList',
    method: 'get',
    params: data
  })
}

// 支付报文信息
export function GetPayorderPushLogList(data) {
  return request({
    url: 'BHOrder/GetPayorderPushLogList',
    method: 'get',
    params: data
  })
}

// 分销下单 查询店铺
export function GetManualOrderShop(data) {
  return request({
    url: 'ManualOrder/GetManualOrderShop',
    method: 'get',
    params: data
  })
}

// 选择店铺联动下拉
export function GetManualOrderInfoByShopNo(data) {
  return request({
    url: 'ManualOrder/GetManualOrderInfoByShopNo',
    method: 'get',
    params: data
  })
}

// 根据网名查询客商信息
export function GetArchiveByBuyerNick(data) {
  return request({
    url: 'ManualOrder/GetArchiveByBuyerNick',
    method: 'get',
    params: data
  })
}

// 查询店铺对应商品
export function GetFXShopWarehouseGoods(data) {
  return request({
    url: 'ManualOrder/GetFXShopWarehouseGoods',
    method: 'get',
    params: data
  })
}

// 仓库下拉
export function GetManualOrderWarehouse(data) {
  return request({
    url: 'ManualOrder/GetManualOrderWarehouse',
    method: 'get',
    params: data
  })
}

// 物流下拉
export function GetManualOrderDelivery(data) {
  return request({
    url: 'ManualOrder/GetManualOrderDelivery',
    method: 'get',
    params: data
  })
}

// 查询商品清单
export function GetGoodsList(data) {
  return request({
    url: 'ManualOrder/GetGoodsList',
    method: 'get',
    params: data
  })
}

// 分销下单列表
export function GetManualOrderList(data) {
  return request({
    url: 'ManualOrder/GetManualOrderList',
    method: 'get',
    params: data
  })
}

// 获取品牌下拉
export function GetManualOrderBrand(data) {
  return request({
    url: 'ManualOrder/GetManualOrderBrand',
    method: 'get',
    params: data
  })
}

// 获取分销商品库存列表
export function GetManualStockList(data) {
  return request({
    url: 'ManualOrder/GetManualStockList',
    method: 'get',
    params: data
  })
}
// 提交手工建单(虚拟下单)
export function CreateOrderByManual(data) {
  return request({
    url: 'ManualOrder/CreateOrderByManual',
    method: 'post',
    data: data
  })
}

// 获取订单详情(虚拟下单)
export function GetManualOrderDetail(data) {
  return request({
    url: 'ManualOrder/GetManualOrderDetail',
    method: 'get',
    params: data
  })
}

// 导入分销商品库存
export function ImportManualStock(data) {
  return request({
    url: 'ManualOrder/ImportManualStock',
    method: 'post',
    data: data
  })
}

// 导入手工建单商品
export function ImportManualOrderGoods(data) {
  return request({
    url: 'ManualOrder/ImportManualOrderGoods',
    method: 'post',
    data: data
  })
}

// 编辑手工下单提交
export function EditOrderByManual(data) {
  return request({
    url: 'ManualOrder/EditOrderByManual',
    method: 'post',
    data: data
  })
}

// 提交付款截图
export function UploadImg(data) {
  return request({
    url: 'ManualOrder/UploadImg',
    method: 'post',
    data: data
  })
}

// 增删改查库存商品
export function EditManualStock(data) {
  return request({
    url: 'ManualOrder/EditManualStock',
    method: 'post',
    data: data
  })
}

// 删除分销订单接口
export function DeleteOrderByManual(data) {
  return request({
    url: 'ManualOrder/DeleteOrderByManual',
    method: 'post',
    data: data
  })
}

/**
 * 分销下单(实际下单)
 * @param {} data
 */
// 获取分销下单列表
export function GetFXOrderList(data) {
  return request({
    url: 'ManualOrder/GetFXOrderList',
    method: 'get',
    params: data
  })
}
// 根据商品查询订单
export function GetManualStockDetail(data) {
  return request({
    url: 'ManualOrder/GetManualStockDetail',
    method: 'get',
    params: data
  })
}

// 店铺下拉
export function GetFXShopList(data) {
  return request({
    url: 'ManualOrder/GetFXShopList',
    method: 'get',
    params: data
  })
}

// 下单人下拉
export function GetFXCreateUserList(data) {
  return request({
    url: 'ManualOrder/GetFXCreateUserList',
    method: 'get',
    params: data
  })
}

// 更新人下拉
export function GetFXUpdateUserList(data) {
  return request({
    url: 'ManualOrder/GetFXUpdateUserList',
    method: 'get',
    params: data
  })
}

// 仓库下拉(根据店铺)
export function GetFXWarehouseList(data) {
  return request({
    url: 'ManualOrder/GetFXWarehouseList',
    method: 'get',
    params: data
  })
}

// 导入商品列表
export function ImportGoodsDetail(data) {
  return request({
    url: 'ManualOrder/ImportGoodsDetail',
    method: 'post',
    data: data
  })
}

// 新增客户主体
export function AddCustomerBody(data) {
  return request({
    url: 'ManualOrder/AddCustomerBody',
    method: 'post',
    data: data
  })
}

// 创建分销订单
export function CreateOrder(data) {
  return request({
    url: 'ManualOrder/CreateOrder',
    method: 'post',
    data: data
  })
}

// 推小程序购物车
export function PushToMiniMallCart(data) {
  return request({
    url: 'ManualOrder/PushToMiniMallCart',
    method: 'post',
    data: data
  })
}

// 修改分销订单
export function UpdateOrder(data) {
  return request({
    url: 'ManualOrder/UpdateOrder',
    method: 'post',
    data: data
  })
}

// 订单详情
export function GetOrderDetail(data) {
  return request({
    url: 'ManualOrder/GetOrderDetail',
    method: 'get',
    params: data
  })
}

// 小程序模糊搜索
export function GetMiniMallCustomerByBuyerNick(data) {
  return request({
    url: 'ManualOrder/GetMiniMallCustomerByBuyerNick',
    method: 'get',
    params: data
  })
}

// 获取小程序商品清单
export function GetMiniMallGoodsList(data) {
  return request({
    url: 'ManualOrder/GetMiniMallGoodsList',
    method: 'get',
    params: data
  })
}

// 获取商品清单列表
export function GetFXGoodsList(data) {
  return request({
    url: 'ManualOrder/GetFXGoodsList',
    method: 'get',
    params: data
  })
}

// 取消订单
export function CancelOrder(data) {
  return request({
    url: 'ManualOrder/CancelOrder',
    method: 'post',
    data: data
  })
}

// 提交客审
export function SubmitToCustomerAudit(data) {
  return request({
    url: 'ManualOrder/SubmitToCustomerAudit',
    method: 'post',
    data: data
  })
}

// 下载订单详情
export function ExportForOrderBlank(data) {
  return request({
    url: 'ManualOrder/ExportForOrderBlank',
    method: 'post',
    params: data
  })
}

// 客审通过
export function PassForCustomerAudit(data) {
  return request({
    url: 'ManualOrder/PassForCustomerAudit',
    method: 'post',
    data: data
  })
}

// 客审驳回
export function RejectToCustomerAudit(data) {
  return request({
    url: 'ManualOrder/RejectToCustomerAudit',
    method: 'post',
    data: data
  })
}

// 提交财审
export function SubmitToFinanceAudit(data) {
  return request({
    url: 'ManualOrder/SubmitToFinanceAudit',
    method: 'post',
    data: data
  })
}

// 财审通过
export function PassForFinanceAudit(data) {
  return request({
    url: 'ManualOrder/PassForFinanceAudit',
    method: 'post',
    data: data
  })
}
// 财审驳回
export function RejectToFinanceAudit(data) {
  return request({
    url: 'ManualOrder/RejectToFinanceAudit',
    method: 'post',
    data: data
  })
}

// 推送旺店通
export function PushToQianzhi(data) {
  return request({
    url: 'ManualOrder/PushToQianzhi',
    method: 'post',
    data: data
  })
}

// 收款类型下拉
export function GetReceiptType(data) {
  return request({
    url: 'ManualOrder/GetReceiptType',
    method: 'get',
    params: data
  })
}

// 批量收款
export function SaveCustomerPayment(data) {
  return request({
    url: 'ManualOrder/SaveCustomerPayment',
    method: 'post',
    data: data
  })
}

// 分销下单 根据网名查询客户
export function GetFXArchiveByBuyerNick(data) {
  return request({
    url: 'ManualOrder/GetFXArchiveByBuyerNick',
    method: 'get',
    params: data
  })
}
// 获取分销虚拟下单 下单人
export function GetManualOrderCreator(data) {
  return request({
    url: 'ManualOrder/GetManualOrderCreator',
    method: 'get',
    params: data
  })
}

// 业务驳回回退
export function BackToEdit(data) {
  return request({
    url: 'ManualOrder/BackToEdit',
    method: 'post',
    data: data
  })
}
// 虚拟下单订单导出
export function ExportForManualOrder(data) {
  return request({
    url: 'ManualOrder/ExportForManualOrder',
    method: 'post',
    data: data
  })
}

// 商品需求列表
export function GetCommodityDemandPageList(data) {
  return request({
    url: 'ManualOrder/GetCommodityDemandPageList',
    method: 'post',
    data: data
  })
}

// 导出商品列表
export function ExportCommodityDemand(data) {
  return request({
    url: 'ManualOrder/ExportCommodityDemand',
    method: 'post',
    data: data
  })
}

// 创建需求选择商品下拉
export function GetProductListByGoodsName(data) {
  return request({
    url: 'ManualOrder/GetProductListByGoodsName',
    method: 'get',
    params: data
  })
}

// 新增编辑需求
export function EditCommodityDemand(data) {
  return request({
    url: 'ManualOrder/EditCommodityDemand',
    method: 'post',
    data: data
  })
}

// 删除需求
export function DeleteCommodityDemandById(data) {
  return request({
    url: 'ManualOrder/DeleteCommodityDemandById',
    method: 'post',
    data: data
  })
}

// 导入需求
export function ImportCommodityDemand(data) {
  return request({
    url: 'ManualOrder/ImportCommodityDemand',
    method: 'post',
    data: data
  })
}

// 提交/审核需求
export function UpdateCommodityDemandRequireStatus(data) {
  return request({
    url: 'ManualOrder/UpdateCommodityDemandRequireStatus',
    method: 'post',
    data: data
  })
}

// 品牌活动列表
export function GetBrandActivityManagementPageList(data) {
  return request({
    url: 'ManualOrder/GetBrandActivityManagementPageList',
    method: 'post',
    data: data
  })
}

// 品牌活动创建人下拉
export function GetBrandActivityManagementCreateUserList(data) {
  return request({
    url: 'ManualOrder/GetBrandActivityManagementCreateUserList',
    method: 'get',
    params: data
  })
}

// 新增/编辑活动
export function EditBrandActivityManagement(data) {
  return request({
    url: 'ManualOrder/EditBrandActivityManagement',
    method: 'post',
    data: data
  })
}

// 导入活动
export function ImportBrandActivityManagement(data) {
  return request({
    url: 'ManualOrder/ImportBrandActivityManagement',
    method: 'post',
    data: data
  })
}

// 删除活动
export function DeleteBrandActivityManagementById(data) {
  return request({
    url: 'ManualOrder/DeleteBrandActivityManagementById',
    method: 'post',
    data: data
  })
}

// 开启/暂停活动
export function UpdateActivityStatusById(data) {
  return request({
    url: 'ManualOrder/UpdateActivityStatusById',
    method: 'post',
    data: data
  })
}

// 同步旺店通状态
export function SynWdtOrderStatus(data) {
  return request({
    url: 'ManualOrder/SynWdtOrderStatus',
    method: 'get',
    params: data
  })
}

//
// 拼多多电子面单手动刷新
export function RebuildPddOrder(data) {
  return request({
    url: 'BHOrder/RebuildPddOrder',
    method: 'post',
    data: data
  })
}

//
// 获取收货地址
export function GetSellerAddress(data) {
  return request({
    url: 'SellerAddress/GetSellerAddress',
    method: 'get',
    params: data
  })
}

// 新增收货地址
export function AddSellerAddress(data) {
  return request({
    url: 'SellerAddress/AddSellerAddress',
    method: 'post',
    data: data
  })
}

// 编辑收货地址
export function UpdateSellerAddress(data) {
  return request({
    url: 'SellerAddress/UpdateSellerAddress',
    method: 'post',
    data: data
  })
}

// 获取收货地址
export function DeleteAddressByAddressId(data) {
  return request({
    url: 'SellerAddress/DeleteAddressByAddressId',
    method: 'get',
    params: data
  })
}

// 根据商品及数量 匹配活动优惠方案
export function GetActivityProgramme(data) {
  return request({
    url: 'SalesActivity/GetActivityProgramme',
    method: 'post',
    data: data
  })
}

// BPM流程轨迹查询
export function GetBPMSchedule(data) {
  return request({
    url: 'ManualOrder/GetBPMSchedule',
    method: 'get',
    params: data
  })
}

// 分销订单 撤销推单
export function CancelSend(data) {
  return request({
    url: 'ManualOrder/CancelSend',
    method: 'post',
    data: data
  })
}

// 分销订单提交申请
export function SubmitFXOrderApproval(data) {
  return request({
    url: 'ManualOrder/SubmitFXOrderApproval',
    method: 'post',
    data: data
  })
}

// 订单未通过财审原因
export function GetFinanceErrorInfo(data) {
  return request({
    url: 'ManualOrder/GetFinanceErrorInfo',
    method: 'get',
    params: data
  })
}

// 订单强制财审详情
export function GetCompelFinanceInfo(data) {
  return request({
    url: 'ManualOrder/GetCompelFinanceInfo',
    method: 'get',
    params: data
  })
}

// 订单强制财审
export function CompelPassForFinanceAudit(data) {
  return request({
    url: 'ManualOrder/CompelPassForFinanceAudit',
    method: 'post',
    data: data
  })
}

// 订单详情 上下页新版
export function GetOrderWithPageTurning(data) {
  return request({
    url: 'ManualOrder/GetOrderWithPageTurning',
    method: 'get',
    params: data
  })
}

// 保宏推送订单详情
export function GetBHTradeDetail(data) {
  return request({
    url: 'BHOrder/GetBHTradeDetail',
    method: 'get',
    params: data
  })
}
// 订单获取物流
export function GetAllLogisticsFreight(data) {
  return request({
    url: 'ManualOrder/GetAllLogisticsFreight',
    method: 'post',
    data: data
  })
}

// 客户订单获取物流
export function khOrderGetAllLogisticsFreight(data) {
  return request({
    url: 'fx/Distribution/GetAllLogisticsFreight',
    method: 'post',
    data: data
  })
}

// 暂不处理
export function SetOrderToNotDispose(data) {
  return request({
    url: 'ManualOrder/SetOrderToNotDispose',
    method: 'get',
    params: data
  })
}
//  提交申请
export function SubmitReview(data) {
  return request({
    url: 'ManualOrder/SubmitReview',
    method: 'post',
    data: data
  })
}

//  批量提交申请
export function SubmitReviewList(data) {
  return request({
    url: 'ManualOrder/SubmitReviewList',
    method: 'post',
    data: data
  })
}

// 审批通过
export function SubmitApprove(data) {
  return request({
    url: 'ManualOrder/SubmitApprove',
    method: 'post',
    data: data
  })
}
// 撤销通过
export function RevokeApply(data) {
  return request({
    url: 'ManualOrder/RevokeApply',
    method: 'post',
    data: data
  })
}
// 驳回
export function SubmitReject(data) {
  return request({
    url: 'ManualOrder/SubmitReject',
    method: 'post',
    data: data
  })
}

// 分销导单批量上传
export function DistributionUploadFile(data) {
  return request({
    url: '/fx/Distribution/DistributionUploadFile',
    method: 'post',
    data: data
  })
}

// 批量发起审核
export function SaveDocumentAndSubmitApprovalTow(data) {
  const { module = 'doc', params } = data
  return request({
    url: module + '/Documents/SaveDocumentAndSubmitApprovalTow',
    method: 'post',
    data: params
  })
}

// 复制
export function GetExportDataByOrder(data) {
  return request({
    url: 'ManualOrder/GetExportDataByOrder',
    method: 'get',
    params: data
  })
}

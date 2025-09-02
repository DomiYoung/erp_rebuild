import request from '@/utils/request'
// 获取仓库列表

export function GetCshopWareHourseList(data) {
  return request({
    url: 'CShop/GetCshopWareHourseList',
    method: 'get',
    params: data
  })
}
// C店商品
export function GetProductList(data) {
  return request({
    url: 'CShop/GetProductList',
    method: 'get',
    params: data
  })
}
// 添加收藏
export function AddProductToWishList(data) {
  return request({
    url: 'CShop/AddProductToWishList',
    method: 'post',
    data: data
  })
}
// 移除收藏
export function RemoveProductFromWishList(data) {
  return request({
    url: 'CShop/RemoveProductFromWishList',
    method: 'post',
    data: data
  })
}
// 生成上新计划
export function GenerateNewGoodsPlan(data) {
  return request({
    url: 'CShop/GenerateNewGoodsPlan',
    method: 'post',
    data: data
  })
}
// 获取日程
export function GetNewListingOrderForCalendar(data) {
  return request({
    url: 'CShop/GetNewListingOrderForCalendar',
    method: 'get',
    params: data
  })
}
// 获取日程
export function GetNewListingOrderList(data) {
  return request({
    url: 'CShop/GetNewListingOrderList',
    method: 'get',
    params: data
  })
}
// 获取日程
export function QueryCshopPlanDetail(data) {
  return request({
    url: 'CShop/QueryCshopPlanDetail',
    method: 'get',
    params: data
  })
}
// 保存日程
export function EditCshopGoodsPlan(data) {
  return request({
    url: 'CShop/EditCshopGoodsPlan',
    method: 'post',
    data: data
  })
}
// 审核
export function ApprovalCshopGoodsPlan(data) {
  return request({
    url: 'CShop/ApprovalCshopGoodsPlan',
    method: 'post',
    data: data
  })
}

// 取消计划
export function CancelCshopGoodsPlan(data) {
  return request({
    url: 'CShop/CancelCshopGoodsPlan',
    method: 'post',
    data: data
  })
}

// 驳回计划
export function RejectCshopGoodsPlan(data) {
  return request({
    url: 'CShop/RejectCshopGoodsPlan',
    method: 'post',
    data: data
  })
}

export function QueryCshopApprovalGoodsList(data) {
  return request({
    url: 'CShop/QueryCshopApprovalGoodsList',
    method: 'get',
    params: data
  })
}
export function QueryCshopApprovalPlanGoods(data) {
  return request({
    url: 'CShop/QueryCshopApprovalPlanGoods',
    method: 'get',
    params: data
  })
}
// 批量审核
export function ApprovalGoodsNum(data) {
  return request({
    url: 'CShop/ApprovalGoodsNum',
    method: 'post',
    data: data
  })
}
// 编辑
export function EditCshopApprovalGoodsNum(data) {
  return request({
    url: 'CShop/EditCshopApprovalGoodsNum',
    method: 'post',
    data: data
  })
}
// 获取商品申请详情
export function QueryApprovalGoodsDetail(data) {
  return request({
    url: 'CShop/QueryApprovalGoodsDetail',
    method: 'get',
    params: data
  })
}
// 计算预估税费
export function CalculateTaxeFee(data) {
  return request({
    url: 'CShop/CalculateTaxeFee',
    method: 'get',
    params: data
  })
}
// 修改成本价
export function ConfrimGoodsCost(data) {
  return request({
    url: 'CShop/ConfrimGoodsCost',
    method: 'post',
    data: data
  })
}
// 确认成本
export function QuicklyConfrimGoodsCost(data) {
  return request({
    url: 'CShop/QuicklyConfrimGoodsCost',
    method: 'post',
    data: data
  })
}
// 获取待确认成本页面
export function QueryCshopApprovalPlanGoodsCost(data) {
  return request({
    url: 'CShop/QueryCshopApprovalPlanGoodsCost',
    method: 'get',
    params: data
  })
}
// 待审核价格
export function QueryCshopApprovalPlanGoodsPrice(data) {
  return request({
    url: 'CShop/QueryCshopApprovalPlanGoodsPrice',
    method: 'get',
    params: data
  })
}

// 待确认采购数量
export function QueryCshopApprovalPlanGoodsCount(data) {
  return request({
    url: 'CShop/QueryCshopApprovalPlanGoodsCount',
    method: 'get',
    params: data
  })
}

// 日志
export function GetCshopShelvesPlanLogData(data) {
  return request({
    url: 'CShop/GetCshopShelvesPlanLogData',
    method: 'get',
    params: data
  })
}
// 批量审核
export function ApprovalCshopGoodsPrice(data) {
  return request({
    url: 'CShop/ApprovalCshopGoodsPrice',
    method: 'post',
    data: data
  })
}
// 上新活动详情单条驳回
export function RejectCshopPlanBySku(data) {
  return request({
    url: 'CShop/RejectCshopPlanBySku',
    method: 'post',
    data: data
  })
}

// 上新列表
export function QueryNewProducts(data) {
  return request({
    url: 'CShop/QueryNewProducts',
    method: 'get',
    params: data
  })
}

// 商品类别
export function GetProductDetailClass(data) {
  return request({
    url: 'CShop/GetProductDetailClass',
    method: 'get',
    params: data
  })
}

// 权限
export function CheckLoginAuth(data) {
  return request({
    url: 'CShop/CheckLoginAuth',
    method: 'get',
    params: data
  })
}

// 新品登记
export function PushNewProducts(data) {
  return request({
    url: 'CShop/PushNewProducts',
    method: 'post',
    data: data
  })
}

// 新品登记详情
export function GetNewProduct(data) {
  return request({
    url: 'CShop/GetNewProduct',
    method: 'get',
    params: data
  })
}

// 驳回
export function RejectNewProducts(data) {
  return request({
    url: 'CShop/RejectNewProducts',
    method: 'post',
    data: data
  })
}

// 新品状态
export function QueryRegisterStatus(data) {
  return request({
    url: 'CShop/QueryRegisterStatus',
    method: 'get',
    params: data
  })
}

// 同步到旺店通
export function CreateWDTGoods(data) {
  return request({
    url: 'CShop/CreateWDTGoods',
    method: 'post',
    data: data
  })
}

// 校验货品编码是否存在
export function CheckGoodsNo(data) {
  return request({
    url: 'CShop/CheckGoodsNo',
    method: 'get',
    params: data
  })
}

// 校验商品条码是否存在
export function CheckProductBarcode(data) {
  return request({
    url: 'CShop/CheckProductBarcode',
    method: 'get',
    params: data
  })
}
// 获取产品地图
export function GetShopGoodsMap(data) {
  return request({
    url: 'Product/GetShopGoodsMap',
    method: 'get',
    params: data
  })
}

// 新增/编辑商品成本列表
export function EditCostPriceRuleSetting(data) {
  return request({
    url: 'CostPriceRuleSetting/EditCostPriceRuleSetting',
    method: 'post',
    data: data
  })
}

// 查询商品成本列表
export function GetCostPriceRuleSettingPageList(data) {
  return request({
    url: 'CostPriceRuleSetting/GetCostPriceRuleSettingPageList',
    method: 'post',
    data: data
  })
}

// 删除商品成本列表
export function DeleteCostPriceRuleSettingById(data) {
  return request({
    url: 'CostPriceRuleSetting/DeleteCostPriceRuleSettingById',
    method: 'post',
    data: data
  })
}

// 导入商品成本列表
export function ImportCostPriceRuleSetting(data) {
  return request({
    url: 'CostPriceRuleSetting/ImportCostPriceRuleSetting',
    method: 'post',
    data: data
  })
}
// 获取店铺包含全部
export function GetShopListIncludeAll(data) {
  return request({
    url: 'CostPriceRuleSetting/GetShopListIncludeAll',
    method: 'get',
    params: data
  })
}
// 批量延期
export function EditCostPriceEndTime(data) {
  return request({
    url: 'CostPriceRuleSetting/EditCostPriceEndTime',
    method: 'post',
    data: data
  })
}
// 导出
export function ExportGetCostPriceRuleSetting(data) {
  return request({
    url: 'CostPriceRuleSetting/ExportGetCostPriceRuleSetting',
    method: 'get',
    params: data
  })
}

// 仓库列表
export function GetWarehouseListIncludeAll(data) {
  return request({
    url: 'CostPriceRuleSetting/GetWarehouseListIncludeAll',
    method: 'get',
    params: data
  })
}

// 天气数据监控
export function GetWeather(data) {
  return request({
    url: 'erp/Weather/GetWeather',
    method: 'get',
    params: data
  })
}

// 获取地区，省，市
export function GetPositionInfoAboutWeather(data) {
  return request({
    url: 'erp/Weather/GetPositionInfoAboutWeather',
    method: 'get',
    params: data
  })
}

// 获取颜色提示
export function GetAllWeatherClothesTips(data) {
  return request({
    url: 'erp/Weather/GetAllWeatherClothesTips',
    method: 'get',
    params: data
  })
}

// 导出
export function ExportWeather(data) {
  return request({
    url: 'erp/Weather/ExportWeather',
    method: 'post',
    responseType: 'blob',
    data
  })
}

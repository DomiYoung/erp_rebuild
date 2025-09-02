// 品牌管理

import request from '@/utils/request'

// 获取CFDA记录列表
export function QueryeCfdaRecord(data) {
  return request({
    url: 'BrandManagement/QueryeCfdaRecord',
    method: 'get',
    params: data
  })
}

// 新增CFDA记录
export function AddCfdaProgressTrack(data) {
  return request({
    url: 'BrandManagement/AddCfdaProgressTrack',
    method: 'post',
    data: data
  })
}
// 删除CFDA记录
export function DeleteCfdaRecord(data) {
  return request({
    url: 'BrandManagement/DeleteCfdaRecord',
    method: 'post',
    data: data
  })
}
// 修改CFDA记录
export function UpdateCfdaRecord(data) {
  return request({
    url: 'BrandManagement/UpdateCfdaRecord',
    method: 'post',
    data: data
  })
}

// 查询详情
export function QueryeCfdaRecordDetail(data) {
  return request({
    url: 'BrandManagement/QueryeCfdaRecordDetail',
    method: 'get',
    params: data
  })
}
// 获取产品信息
export function QueryCfdaProductInfo(data) {
  return request({
    url: 'BrandManagement/QueryCfdaProductInfo',
    method: 'get',
    params: data
  })
}
// 获取产品负责人

export function GetCfdaResponseManList(data) {
  return request({
    url: 'BrandManagement/GetCfdaResponseManList',
    method: 'get',
    params: data
  })
}

// 新增私有品牌
export function AddPrivateBrand(data) {
  return request({
    url: 'BrandManagement/AddPrivateBrand',
    method: 'post',
    data: data
  })
}
// 删除私有品牌
export function DeletePrivateBrand(data) {
  return request({
    url: 'BrandManagement/DeletePrivateBrand',
    method: 'post',
    data: data
  })
}
// 查询私有品牌列表
export function QueryePrivateBrand(data) {
  return request({
    url: 'BrandManagement/QueryePrivateBrand',
    method: 'get',
    params: data
  })
}
// 查询私有商品列表
export function QueryPrivateGoods(data) {
  return request({
    url: 'BrandManagement/QueryPrivateGoods',
    method: 'get',
    params: data
  })
}
// 查询私有商品下拉列表
export function QueryGoods(data) {
  return request({
    url: 'BrandManagement/QueryGoods',
    method: 'get',
    params: data
  })
}
// 新增私有商品
export function AddPrivateGoodsByShop(data) {
  return request({
    url: 'BrandManagement/AddPrivateGoodsByShop',
    method: 'post',
    data: data
  })
}
// 删除私有商品
export function DeletePrivateGoods(data) {
  return request({
    url: 'BrandManagement/DeletePrivateGoods',
    method: 'post',
    data: data
  })
}

// 查询总代国际销售Credit
export function InternationalSalesCreditList(data) {
  return request({
    url: 'InternationalSales/InternationalSalesCreditList',
    method: 'get',
    params: data
  })
}
// 查询总代国际销售Credit单条 新增的时候
export function RequestTradeDetail(data) {
  return request({
    url: 'InternationalSales/RequestTradeDetail',
    method: 'get',
    params: data
  })
}
// 查询总代国际销售Credit单条 编辑的时候
export function InternationalSalesCreditDetail(data) {
  return request({
    url: 'InternationalSales/InternationalSalesCreditDetail',
    method: 'get',
    params: data
  })
}
// 保存credit
export function SaveInternationalSalesCredit(data) {
  return request({
    url: 'InternationalSales/SaveInternationalSalesCredit',
    method: 'post',
    data: data
  })
}
// 导出
export function ExportSalesCredit(data) {
  return request({
    url: 'InternationalSales/ExportSalesCredit',
    method: 'get',
    params: data
  })
}
// credit 筛选客户下拉框
export function RequestCreditCustList(data) {
  return request({
    url: 'InternationalSales/RequestCreditCustList',
    method: 'get',
    params: data
  })
}
// 查询列表
export function QuerySkuTrackConfig(data) {
  return request({
    url: 'SkuTrackConfig/QuerySkuTrackConfig',
    method: 'post',
    data: data
  })
}
// 查询新增的sku列表
export function QuerySkuList(data) {
  return request({
    url: 'SkuTrackConfig/QuerySkuList',
    method: 'post',
    data: data
  })
}
// 保存新增的sku列表
export function SaveSkuTrackConfig(data) {
  return request({
    url: 'SkuTrackConfig/SaveSkuTrackConfig',
    method: 'post',
    data: data
  })
}

// 批量推送
export function PushSkuTrackConfig(data) {
  return request({
    url: 'SkuTrackConfig/PushSkuTrackConfig',
    method: 'post',
    data: data
  })
}

// 删除
export function DeleteSkuTrackConfig(data) {
  return request({
    url: 'SkuTrackConfig/DeleteSkuTrackConfig',
    method: 'post',
    data: data
  })
}

/** 品牌授权信息一览**/
//  获取品牌授权信息列表
export function GetListByCondition(data) {
  return request({
    url: 'ProductAuthorization/GetListByCondition',
    method: 'get',
    params: data
  })
}
// 品牌授权数据导入
export function PostImport(data) {
  return request({
    url: 'ProductAuthorization/Import',
    method: 'post',
    data: data
  })
}
// 将画面检索数据导出为csv格式文件
export function GetExport(data) {
  return request({
    url: 'ProductAuthorization/Export',
    method: 'get',
    params: data
  })
}
// 商品授权信息保存
export function PostSave(data) {
  return request({
    url: 'ProductAuthorization/Save',
    method: 'post',
    data: data
  })
}

// 删除,可删除多个英文逗号分隔
export function GetDelete(data) {
  return request({
    url: 'ProductAuthorization/Delete',
    method: 'get',
    params: data
  })
}

// 驳回
export function RejectProductAuthorization(data) {
  return request({
    url: 'ProductAuthorization/RejectProductAuthorization',
    method: 'post',
    data: data
  })
}
// 获取品牌模板  GET /api/ProductAuthorization/GetBrandDocTemplate
export function GetBrandDocTemplate(data) {
  return request({
    url: 'ProductAuthorization/GetBrandDocTemplate',
    method: 'get',
    params: data
  })
}
// 生成授权书 /api/ProductAuthorization/WordToPdf/{id}
export function GetWordToPdf(data) {
  return request({
    url: 'ProductAuthorization/WordToPdf',
    method: 'get',
    params: data
  })
}
// 品牌授权信息明细画面
export function GetBDetailById(data) {
  return request({
    url: 'ProductAuthorization/GetBDetailById',
    method: 'get',
    params: data
  })
}
// 获取公章下拉列表
export function GetChapterList(data) {
  return request({
    url: 'ProductAuthorization/GetChapterList',
    method: 'get',
    params: data
  })
}
//  获取授权品牌下拉列表
export function GetBrandList(data) {
  return request({
    url: 'ProductAuthorization/GetBrandList',
    method: 'get',
    params: data
  })
}
// 审核
export function AduitProductAuthorization(data) {
  return request({
    url: 'ProductAuthorization/AduitProductAuthorization',
    method: 'post',
    data: data
  })
}

// ***品牌追踪配置  新增
// 导出
export function ExportSkuTrackConfig(data) {
  return request({
    url: 'SkuTrackConfig/ExportSkuTrackConfig',
    method: 'post',
    data: data
  })
}

// 编辑推送渠道类型
export function EditSkuChannel(data) {
  return request({
    url: 'SkuTrackConfig/EditSkuChannel',
    method: 'post',
    data: data
  })
}
// 审核权限 ReviewBList
export function ReviewBList(data) {
  return request({
    url: 'ProductAuthorization/ReviewBList',
    method: 'get',
    params: data
  })
}
// 查询分销店铺信息
export function GetSellerInfoWithFilter(data) {
  return request({
    url: 'brdms/BrandAuthorized/GetSellerInfoWithFilter',
    method: 'get',
    params: data
  })
}
// 查询内部渠道信息
export function GetSalesChannelList(data) {
  return request({
    url: 'erp/Shop/GetSalesChannelList',
    method: 'get',
    params: data
  })
}
// 查询品牌信息（总代，自有）
export function GetBrandInfoAuthorizationWithFilter(data) {
  return request({
    url: 'brdms/BrandAuthorized/GetBrandInfoAuthorizationWithFilter',
    method: 'get',
    params: data
  })
}
// 查询店铺名称（非分销渠道）
export function GetShopName(data) {
  return request({
    url: 'brdms/BrandAuthorized/GetShopName',
    method: 'get',
    params: data
  })
}
// 查询授权方信息
export function GetOrganization(data) {
  return request({
    url: 'brdms/BrandAuthorized/GetOrganization',
    method: 'get',
    params: data
  })
}
// 预览授权方信息
export function PreviewAuthorization(data) {
  return request({
    url: 'brdms/BrandAuthorized/PreviewAuthorization',
    method: 'post',
    data
  })
}
// 根据品牌查询模板
export function GetTemplate(data) {
  return request({
    url: 'brdms/BrandAuthorized/GetTemplate',
    method: 'get',
    params: data
  })
}
// 查询复制时需要的详情信息
export function GetDetailForCopy(data) {
  return request({
    url: 'brdms/BrandAuthorized/GetDetailForCopy',
    method: 'get',
    params: data
  })
}
// 查询已存在的授权结束日期
export function GetExpireTimeEnd(data) {
  return request({
    url: 'brdms/BrandAuthorized/GetExpireTimeEnd',
    method: 'post',
    data: data
  })
}
// 查询合同信息
export function GetContractInfo(data) {
  return request({
    url: 'brdms/BrandAuthorized/GetContractInfo',
    method: 'get',
    params: data
  })
}

// 黑名单校验
export function BlackListCheck(data) {
  return request({
    url: 'brdms/BrandAuthorized/BlackListCheck',
    method: 'get',
    params: data
  })
}
// 授权区间校验
export function AuthorizedTimeCheck(data) {
  return request({
    url: 'brdms/BrandAuthorized/AuthorizedTimeCheck',
    method: 'get',
    params: data
  })
}

// 作废重开
export function BecomeInvalid(data) {
  return request({
    url: 'brdms/BrandAuthorized/BecomeInvalid',
    method: 'get',
    params: data
  })
}

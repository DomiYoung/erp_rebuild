import request from '@/utils/request'

// 查询页面tab列表及tab页中报表数据
export function GetPageListInfoByRouter(data) {
  return request({
    url: 'CombPageFunction/GetPageListInfoByRouter',
    method: 'get',
    params: data
  })
}

// 业务经营损益表
export function CostBenefitAnalysis(data) {
  return request({
    url: 'erp/CostBenefitAnalysis/QueryBrandDimension',
    method: 'get',
    params: data
  })
}

// 获取分类和spu数据
export function GetCategoriesAndSpus(data) {
  return request({
    url: 'erp/CoreDataSpuGoodsRelation/GetCategoriesAndSpus',
    method: 'get',
    params: data
  })
}
// 业务经营损益表-产品维度
export function QueryProductDimension(data) {
  return request({
    url: 'erp/CostBenefitAnalysis/QueryProductDimension',
    method: 'get',
    params: data
  })
}
// 判断private_id是否生效
export function ExistPrivateCustomization(data) {
  return request({
    url: 'SearchTool/ExistPrivateCustomization',
    method: 'get',
    params: data
  })
}


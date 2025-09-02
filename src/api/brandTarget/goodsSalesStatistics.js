// 商品销售统计
import request from '@/utils/request'

// 商品销售统计列表
export function GetBcstGoodsSalesStatisticList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/GetBcstGoodsSalesStatisticList',
    method: 'get',
    params: data
  })
}

// 商品销售统计导出
export function ExportBcstGoodsSalesStatisticList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/ExportBcstGoodsSalesStatisticList',
    method: 'get',
    params: data
  })
}

// 商品销售统计详情
export function GetBcstGoodsSalesChannelDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/GetBcstGoodsSalesChannelDetailList',
    method: 'get',
    params: data
  })
}

// 商品销售统计详情导出
export function ExportBcstGoodsSalesChannelDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/ExportBcstGoodsSalesChannelDetailList',
    method: 'get',
    params: data
  })
}

// 商品销售统计详情
export function GetBcstChannelBrandDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/GetBcstChannelBrandDetailList',
    method: 'get',
    params: data
  })
}

// 导出商品销售统计详情
export function ExportChannelBrandDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/ExportChannelBrandDetailList',
    method: 'get',
    params: data
  })
}

// 商品销售统计详情导出
// export function ExportBcstGoodsSalesChannelDetailList(data) {
//   return request({
//     url: 'BcstGoodsSalesStatistic/ExportBcstGoodsSalesChannelDetailList',
//     method: 'get',
//     params: data
//   })
// }

// 查询小组销售统计列表
export function GetBcstGoodsSalesGroupDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/GetBcstGoodsSalesGroupDetailList',
    method: 'get',
    params: data
  })
}

// 导出小组销售统计
export function ExportBcstGoodsSalesGroupDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/ExportBcstGoodsSalesGroupDetailList',
    method: 'get',
    params: data
  })
}

export function GetBcstGoodsSalesSalesUnitDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/GetBcstGoodsSalesSalesUnitDetailList',
    method: 'get',
    params: data
  })
}

// 查询渠道详情-商品销售统计
export function GetBcstChannelDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/GetBcstChannelDetailList',
    method: 'get',
    params: data
  })
}

// 导出渠道详情-商品销售统计
export function ExportChannelSalesDetailList(data) {
  return request({
    url: 'BcstGoodsSalesStatistic/ExportChannelSalesDetailList',
    method: 'get',
    params: data
  })
}

// 品牌达成统计 => 详情渠道达成统计 => 详情-小组达成统计
// 查询小组达成统计
export function GetBcstGroupSalesStatistic(data) {
  return request({
    url: 'BcstSalesStatistic/GetBcstGroupSalesStatistic',
    method: 'get',
    params: data
  })
}

// 品牌达成统计 => 详情渠道达成统计 => 详情-小组达成统计弹框数据
export function GetGroupPageList(data) {
  return request({
    url: 'BcstSalesStatistic/GetGroupPageList',
    method: 'get',
    params: data
  })
}


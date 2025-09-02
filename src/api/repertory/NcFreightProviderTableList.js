import request from '@/utils/request'

// 获取店铺下拉菜单
export function GetShopList(data) {
  return request({
    url: 'nc/BaseData/GetShopList/shop',
    method: 'get',
    params: data
  })
}

// 获取仓库的下拉
export function GetWarehouseList(data) {
  return request({
    url: 'nc/BaseData/GetWarehouseList/warehouse',
    method: 'get',
    params: data
  })
}

// 物流承运商
export function GetLogisticsList(data) {
  return request({
    url: 'nc/BaseData/GetLogisticsList/logistics',
    method: 'get',
    params: data
  })
}

// 物流供应商
export function GetProvideList(data) {
  return request({
    url: 'nc/BaseData/GetProvideList/provider',
    method: 'get',
    params: data
  })
}

export function GetProvideIdList(data) {
  return request({
    url: 'nc/BaseData/GetProvideIdList/providerId',
    method: 'get',
    params: data
  })
}

// 主体公司
export function GetProvidercompany(data) {
  return request({
    url: 'nc/BaseData/GetLogisticsCompanyList/providercompany',
    method: 'get',
    params: data
  })
}


// 财务管理

import request from '@/utils/request'
// 主体公司
export function GetProvidercompany(data) {
  return request({
    url: 'nc/BaseData/GetLogisticsCompanyList/providercompany',
    method: 'get',
    params: data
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
// 终止合作
export function StopCooprate(data) {
  return request({
    url: 'nc/NcQuotaTbl/Stop',
    method: 'post',
    data: data
  })
}

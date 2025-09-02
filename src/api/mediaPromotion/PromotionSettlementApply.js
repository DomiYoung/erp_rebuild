import request from '@/utils/request';

// 查询结算公司
export function GetSettleCompanyList(data) {
  return request({
    url: 'CelebPromote/GetSettleCompanyList',
    method: 'get',
    params: data
  })
}

// 发起结算列表
export function GetCelebritySettlementList(data) {
  return request({
    url: 'CelebPromote/GetCelebritySettlementList',
    method: 'get',
    params: data
  })
}

// 撤回申请
export function RevokeCelebritySettlement(data) {
  return request({
    url: 'CelebPromote/RevokeCelebritySettlement',
    method: 'post',
    data: data
  })
}

// 发起结算
export function StartCelebritySettlement(data) {
  return request({
    url: 'CelebPromote/StartCelebritySettlement',
    method: 'post',
    data: data
  })
}

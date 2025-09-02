// 转样品下单列表
import request from '@/utils/request'

// 样品单对比
export function GetSampleOrderContrast(data) {
  return request({
    url: 'ShopSettlement/GetSampleOrderContrast',
    method: 'get',
    params: data
  })
}
// 转样品单导入
export function ImportTurnSampleOrder(data) {
  return request({
    url: 'ShopSettlement/ImportTurnSampleOrder',
    method: 'post',
    data: data
  })
}

// 原单列表
export function GetSourceOrder(data) {
  return request({
    url: 'ShopSettlement/GetSourceOrder',
    method: 'get',
    params: data
  })
}

// 转单列表
export function GetTurnOrder(data) {
  return request({
    url: 'ShopSettlement/GetTurnOrder',
    method: 'get',
    params: data
  })
}

//  运费管理
import request from '@/utils/request'

// 获取订单运费列表
export function GetTradeFreightFullList(data) {
  return request({
      url: 'TradeFreight/GetTradeFreightFullList',
      method: 'get',
      params: data
  })
}

// 导出运费列表
export function ExportTradeFreightFullList(data) {
  return request({
    url: 'TradeFreight/ExportTradeFreightFullList',
    method: 'get',
    params: data
  })
}

// 导入运费列表
export function ImportTradeFreight(data) {
  return request({
    url: 'TradeFreight/ImportTradeFreight',
    method: 'post',
    data: data
  })
}

// 查询有几条任务正在进行
export function GetTaskCount(data) {
  return request({
    url: 'TradeFreight/GetTaskCount',
    method: 'get',
    params: data
  })
}

// 获取导入运单情况详情
export function GetImportTradeFreightSituation(data) { 
  return request({
    url: 'TradeFreight/GetImportTradeFreightSituation',
    method: 'get',
    params: data
  })
}

// 更新任务状态
export function UpdateCurrentCompletedCount (data) {
  return request({
    url: 'TradeFreight/UpdateCurrentCompletedCount',
    method: 'post',
    data: data
  })
}

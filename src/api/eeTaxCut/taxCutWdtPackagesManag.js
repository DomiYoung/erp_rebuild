// 旺店通组合装

import request from '@/utils/request'

// 商品下拉
export function GetWdtGoodsSuitesNameOrNo(data) {
  return request({
    url: 'EETaxCut/GetWdtGoodsSuitesNameOrNo',
    method: 'get',
    params: data
  })
}

// 组合装table
export function GetWdtGoodsSuites(data) {
  return request({
    url: 'EETaxCut/GetWdtGoodsSuites',
    method: 'get',
    params: data
  })
}

// 旺店通组合装-导出
export function ExportWdtGoodsSuites(data) {
  return request({
    url: 'EETaxCut/ExportWdtGoodsSuites',
    method: 'get',
    params: data
  })
}

// 旺店通组合装-编辑
export function UpdateWdtGoodsSuite(data) {
  return request({
    url: 'EETaxCut/UpdateWdtGoodsSuite',
    method: 'post',
    data
  })
}

// 旺店通组合装-同步
export function SyncSuiteBySuiteNo(data) {
  return request({
    url: 'EETaxCut/SyncSuiteBySuiteNo',
    method: 'get',
    params: data
  })
}

// 更新主商品标志
export function UpdateMainFlag(data) {
  return request({
    url: 'EETaxCut/UpdateMainFlag',
    method: 'post',
    data
  })
}
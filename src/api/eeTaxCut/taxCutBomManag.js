// bom物料清单
import request from '@/utils/request'

// list
export function GetCombination(data) {
  return request({
    url: 'EETaxCut/GetCombination',
    method: 'get',
    params: data
  })
}

// 删除bom
export function DelCombination(data) {
  return request({
    url: 'EETaxCut/DelCombination',
    method: 'post',
    data
  })
}

// 导出
export function ExportCombination(data) { 
  return request({
    url: 'EETaxCut/ExportCombination',
    method: 'get',
    params: data
  })
}

// 导入
export function pushCombination(data) {
  return request({
    url: 'EETaxCut/pushCombination',
    method: 'post',
    data
  })
}

// 根据物料编码获取商品
export function GetProductBySpecNo(data) { 
  return request({
    url: 'EETaxCut/GetProductBySpecNo',
    method: 'get',
    params: data
  })
}

// 根据商品编码/商品名获取商品
export function GetProductBySpecNoOrGoodsName(data) { 
  return request({
    url: 'EETaxCut/GetProductBySpecNoOrGoodsName',
    method: 'get',
    params: data
  })
}

// 编辑保存
export function UpdateCombination(data) {
  return request({
    url: 'EETaxCut/UpdateCombination',
    method: 'post',
    data
  })
}

// 新增保存
export function AddCombination(data) {
  return request({
    url: 'EETaxCut/AddCombination',
    method: 'post',
    data
  })
}
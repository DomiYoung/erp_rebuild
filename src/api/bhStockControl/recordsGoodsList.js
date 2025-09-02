/*
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 14:17:09
 * @LastEditors: etong
 * @LastEditTime: 2020-12-03 13:50:54
 */
import request from '@/utils/request'

// 查询
export function GetGoodsList(data) {
  return request({
    url: 'wmsoak/GetGoodsList',
    method: 'get',
    params: data
  })
}

// 修改保质期
export function ChangeGoodsShelfLife(data) {
  return request({
    url: 'wmsoak/ChangeGoodsShelfLife',
    method: 'post',
    data: data
  })
}

// 导入
export function SycnGoodsHandly(data) {
  return request({
    url: 'wmsoak/SycnGoodsHandly',
    method: 'post',
    data: data
  })
}

// 下载
export function ExportWmsGoods(data) {
  return request({
    url: 'wmsoak/ExportWmsGoods',
    method: 'get',
    params: data
  })
}

// 导入
export function ImportGoodsExcel(data) {
  return request({
    url: 'wmsoak/ImportGoodsExcel',
    method: 'post',
    data
  })
}

// 获取备案编号
export function GetProductListByBarcode(data) {
  return request({
    url: 'wmsoak/GetProductListByBarcode',
    method: 'get',
    params: data
  })
}

//  根据id更新备案货品商品编码
export function UpdateSpecNo(data) {
  return request({
    url: 'wmsoak/UpdateSpecNo',
    method: 'post',
    data
  })
}

//  根据id修改出库顺序
export function ChangeGoodsOutSortNo(data) {
  return request({
    url: 'wmsoak/ChangeGoodsOutSortNo',
    method: 'post',
    data
  })
}

//  根据id锁定/解锁
export function ChangeGoodsLockStatus(data) {
  return request({
    url: 'wmsoak/ChangeGoodsLockStatus',
    method: 'post',
    data
  })
}

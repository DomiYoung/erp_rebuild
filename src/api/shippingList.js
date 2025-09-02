/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-09-15 17:17:51
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-02 17:34:09
 * @FilePath: \oak\src\api\shippingList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// 出库列表
import request from '@/utils/request'

// 编辑出货单周期
export function EditOutCargoCycle(data) {
  return request({
    url: 'erp/ErpOutCargo/EditOutCargoCycle',
    method: 'post',
    data: data
  })
}

// 编辑商品备注
export function EditOutCargoRemark(data) {
  return request({
    url: 'erp/ErpOutCargo/EditOutCargoRemark',
    method: 'post',
    data: data
  })
}

// 删除包材备注
export function DelErpProductionRemark(data) {
  return request({
    url: 'erp/ErpOutCargo/DelErpProductionRemark',
    method: 'post',
    data: data
  })
}

// 添加包材备注
export function AddErpProductionRemark(data) {
  return request({
    url: 'erp/ErpOutCargo/AddErpProductionRemark',
    method: 'post',
    data: data
  })
}

// 获取最后更新时间
export function GetAutoOutCargoChangeTime(data) {
  return request({
    url: 'erp/ErpOutCargo/GetAutoOutCargoChangeTime',
    method: 'get',
    params: data
  })
}

// 出货单数据更新
export function AutoChangeOutCargo(data) {
  return request({
    url: 'erp/ErpOutCargo/AutoChangeOutCargo',
    method: 'post',
    data: data
  })
}

// 成品主包材列表查询
export function GetList(data) {
  return request({
    url: 'erp/Query/GetList',
    method: 'post',
    data: data
  })
}

// 出货表列表查询
export function GetPageList(data) {
  return request({
    url: 'erp/Query/GetPageList',
    method: 'post',
    data: data
  })
}

// 设置主包材列表查询
export function GetMainPackingMaterialDataSource(data) {
  return request({
    url: 'erp/ErpOutCargo/GetMainPackingMaterialDataSource',
    method: 'get',
    params: data
  })
}

// 设置主包材
export function SetMainPackingMaterial(data) {
  return request({
    url: 'erp/ErpOutCargo/SetMainPackingMaterial',
    method: 'post',
    data: data
  })
}

// 移除/恢复移除的商品
export function ToggleOutCargoIsShow(data) {
  return request({
    url: 'erp/ErpOutCargo/ToggleOutCargoIsShow',
    method: 'post',
    data: data
  })
}

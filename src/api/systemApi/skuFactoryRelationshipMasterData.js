/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-01-16 16:25:27
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-01-21 14:45:20
 * @FilePath: /oak/src/api/systemApi/skuFactoryRelationshipMasterData.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询sku下拉数据源
export function QueryMaterialByName(data) {
  return request({
    url: 'maple/MapleMaterial/QueryMaterialByName',
    method: 'get',
    params: data
  })
}

// 导入数据
export function Import(data) {
  return request({
    url: 'erp/MapleMaterialFactory/Import',
    method: 'get',
    params: data
  })
}

// 根据BOM展开
export function BomExpand(data) {
  return request({
    url: 'erp/MapleMaterialFactory/BomExpand',
    method: 'post',
    data
  })
}


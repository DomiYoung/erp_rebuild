// 仓库

import request from '@/utils/request'
// 获取仓库列表
export function GetWarehouseFullList(data) {
    return request({
        url: 'Warehouse/GetWarehouseFullList',
        method: 'get',
        params: data
    })
}
// 库存同步
export function ResyncWarehouse(data) {
    return request({
        url: 'Warehouse/ResyncWarehouse',
        method: 'get',
        params: data
    })
}

// 编辑
export function UpdateWarehouseInfo(data) {
    return request({
        url: 'Warehouse/UpdateWarehouseInfo',
        method: 'post',
        data: data
    })
}
// 库存中心

import request from '@/utils/request'

// 获取进销存台账
export function GetCainiaoStockSummaryList(data) {
    return request({
        url: 'Cainiao/GetCainiaoStockSummaryList',
        method: 'get',
        params: data
    })
}

// 上传文件
export function ProcessUploadSummaryData(data) {
    return request({
        url: 'Cainiao/ProcessUploadSummaryData',
        method: 'post',
        data: data
    })
}

// 获取旺店通未同步订单列表
export function GetWdtUnsyncOrderList(data) {
    return request({
        url: 'Cainiao/GetWdtUnsyncOrderList',
        method: 'get',
        params: data
    })
}
// 创建订单到补单店
export function CreateWdtUnsyncOrderList(data) {
    return request({
        url: 'Cainiao/CreateWdtUnsyncOrderList',
        method: 'post',
        data: data
    })
}

// 获取天猫漏发订单
export function GetWdtNotDeliveredOrderList(data) {
    return request({
        url: 'Cainiao/GetWdtNotDeliveredOrderList',
        method: 'get',
        params: data
    })
}
// 获取菜鸟仓库存
export function QueryCainiaoStockChangeList(data) {
    return request({
        url: 'Cainiao/QueryCainiaoStockChangeList',
        method: 'get',
        params: data
    })
}
// 上传
export function ImportCainiaoStockOutInfo(data) {
    return request({
        url: 'Cainiao/ImportCainiaoStockOutInfo',
        method: 'post',
        data: data
    })
}
// 标记
export function SpecialStockMark(data) {
    return request({
        url: 'Cainiao/SpecialStockMark',
        method: 'post',
        data: data
    })
}
// 库存对比
export function QueryCainiaoMonthlyStockInfo(data) {
    return request({
        url: 'Cainiao/QueryCainiaoMonthlyStockInfo',
        method: 'get',
        params: data
    })
}
// 库存对比
export function QueryCainiaoMonthlyStockInfoDetail(data) {
    return request({
        url: 'Cainiao/QueryCainiaoMonthlyStockInfoDetail',
        method: 'get',
        params: data
    })
}

// 菜鸟出入库自动匹配
export function CainiaoStockAutoMatch(data) {
    return request({
        url: 'Cainiao/CainiaoStockAutoMatch',
        method: 'post',
        data: data
    })
}
// 菜鸟出入库移除匹配项
export function CainiaoStockRemoveItemFromMap(data) {
    return request({
        url: 'Cainiao/CainiaoStockRemoveItemFromMap',
        method: 'post',
        data: data
    })
}
// 菜鸟出入库新增项
export function CainiaoStockAddItemToMap(data) {
    return request({
        url: 'Cainiao/CainiaoStockAddItemToMap',
        method: 'post',
        data: data
    })
}
// 根据单号查询旺店通信息
export function CainiaoStockQueryErpStockInfo(data) {
    return request({
        url: 'Cainiao/CainiaoStockQueryErpStockInfo',
        method: 'get',
        params: data
    })
}
// 菜鸟出入库编辑
export function CainiaoStockEditItemFromMap(data) {
    return request({
        url: 'Cainiao/CainiaoStockEditItemFromMap',
        method: 'post',
        data: data
    })
}
// 销售出库对比
export function QueryCainiaoMonthlySalesStockOut(data) {
    return request({
        url: 'Cainiao/QueryCainiaoMonthlySalesStockOut',
        method: 'get',
        params: data
    })
}

// 销售出库匹配
export function QueryCainiaoSalesStockOUtmatchList(data) {
    return request({
        url: 'Cainiao/QueryCainiaoSalesStockOUtmatchList',
        method: 'get',
        params: data
    })
}

// 创建匹配任务
export function MatchCainiaoSalesStockOut(data) {
    return request({
        url: 'Cainiao/MatchCainiaoSalesStockOut',
        method: 'post',
        data: data
    })
}
// 导出销售出库
export function ExportCainiaoSalesStockOut(data) {
    return request({
        url: 'Cainiao/ExportCainiaoSalesStockOut',
        method: 'post',
        data: data
    })
}
// 调拨入库导出
export function ExportCainiaoTransferStockIn(data) {
    return request({
        url: 'Cainiao/ExportCainiaoTransferStockIn',
        method: 'post',
        data: data
    })
}
// 菜鸟调拨出库导出
export function ExportCainiaoTransferStockOut(data) {
    return request({
        url: 'Cainiao/ExportCainiaoTransferStockOut',
        method: 'post',
        data: data
    })
}
// 菜鸟采购入库单导出
export function ExportCainiaoPurchaseStockIn(data) {
    return request({
        url: 'Cainiao/ExportCainiaoPurchaseStockIn',
        method: 'post',
        data: data
    })
}
// 菜鸟采商品编码修改
export function EditCainiaoGoodsNo(data) {
    return request({
        url: 'Cainiao/EditCainiaoGoodsNo',
        method: 'post',
        data: data
    })
}
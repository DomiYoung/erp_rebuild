import request from '@/utils/request'
// 获取税率
export function GetDocTypeList(data) {
  return request({
    url: 'erp/StockIoDoc/GetDocTypeList',
    method: 'get',
    params: data
  })
}
// 停用单据类型
export function DisableDocType(data) {
  return request({
    url: 'erp/StockIoDoc/DisableDocType',
    method: 'post',
    data: data
  })
}

// 启用单据类型
export function EnableDocType(data) {
  return request({
    url: 'erp/StockIoDoc/EnableDocType',
    method: 'post',
    data: data
  })
}

// 其他入库申请  获取仓库下拉数据源  GetStockIoWarehouse
export function GetStockIoWarehouse(data) {
  return request({
    url: 'erp/StockIoDoc/GetStockIoWarehouse',
    method: 'get',
    params: data
  })
}

// 其他入库申请 再次同步  https://gatetest.shjinjia.com.cn/api/erp/StockIoDoc/AgainSyncStockInOrder
export function AgainSyncStockInOrder(data) {
  return request({
    url: 'erp/StockIoDoc/AgainSyncStockInOrder',
    method: 'post',
    data: data
  })
}

// 其他出库申请 再次同步
export function AgainSyncStockOutOrder(data) {
  return request({
    url: 'erp/StockIoDoc/AgainSyncStockOutOrder',
    method: 'post',
    data: data
  })
}

// 导入  https://gatetest.shjinjia.com.cn/api/erp/StockIoDoc/ImportGoods
export function ImportGoods(data) {
  return request({
    url: 'erp/StockIoDoc/ImportGoods',
    method: 'post',
    data: data
  })
}

// 组装拆卸单 get erp/ErpAssemblyTemplate/ImportTemplateData
export function ImportTemplateData(data) {
  return request({
    url: 'erp/ErpAssemblyTemplate/ImportTemplateData',
    method: 'post',
    data: data
  })
}

// 作废 erp/ErpAssemblyTemplate/NullifyTemplate
export function NullifyTemplate(data) {
  return request({
    url: 'erp/ErpAssemblyTemplate/NullifyTemplate',
    method: 'post',
    data: data
  })
}

// 选择商品  erp/ProductSku/GetProducts
export function GetProducts(data) {
  return request({
    url: 'erp/ProductSku/GetProducts',
    method: 'get',
    params: data
  })
}

// 选择商品 erp/ProductSku/GetProductsWithStock
export function GetProductsWithStock(data) {
  return request({
    url: 'erp/ProductSku/GetProductsWithStock',
    method: 'get',
    params: data
  })
}

// 组装拆卸单 作废  erp/ErpAssemblyTemplate/NullifyTemplate
export function NullifyAssemblyTemplate(data) {
  return request({
    url: 'erp/ErpAssemblyTemplate/NullifyTemplate',
    method: 'post',
    data: data
  })
}

// 关闭单据  https://gatetest.shjinjia.com.cn/api/erp/StockIoDoc/CloseStockIoDoc
export function CloseStockInOrder(data) {
  return request({
    url: 'erp/StockIoDoc/CloseStockInOrder',
    method: 'post',
    data: data
  })
}

// 关闭单据  https://gatetest.shjinjia.com.cn/api/erp/StockIoDoc/CloseStockOutOrder
export function CloseStockOutOrder(data) {
  return request({
    url: 'erp/StockIoDoc/CloseStockOutOrder',
    method: 'post',
    data: data
  })
}

// 源单单号 get   GET   /erp/ErpAssemblyOrder/GetDisAndAssemblyOrders
export function GetDisAndAssemblyOrders(data) {
  return request({
    url: 'erp/ErpAssemblyOrder/GetDisAndAssemblyOrders',
    method: 'get',
    params: data
  })
}

// 组装单导入  erp/ErpAssemblyOrder/ImportErpAssemblyOrderDetail
export function ImportErpAssemblyOrderDetail(data) {
  return request({
    url: 'erp/ErpAssemblyOrder/ImportErpAssemblyOrderDetail',
    method: 'post',
    data: data
  })
}
// 组装单 删除 erp/Documents/DeleteDocumentById
export function DeleteDocumentById(data) {
  return request({
    url: 'erp/Documents/DeleteDocumentById',
    method: 'post',
    data: data
  })
}

// 组装单 erp/ErpAssemblyOrder/Close post
export function CloseAssemblyOrder(data) {
  return request({
    url: 'erp/ErpAssemblyOrder/Close',
    method: 'post',
    data: data
  })
}

// 拆卸单  erp/ErpDisassemblyOrder/ImportErpDisassemblyOrderDetail  post
export function ImportErpDisassemblyOrderDetail(data) {
  return request({
    url: 'erp/ErpDisassemblyOrder/ImportErpDisassemblyOrderDetail',
    method: 'post',
    data: data
  })
}

// 拆卸单 关闭 erp/ErpDisassemblyOrder/Close
export function CloseDisassemblyOrder(data) {
  return request({
    url: 'erp/ErpDisassemblyOrder/Close',
    method: 'post',
    data: data
  })
}

// 批量推送NC StockIoDoc/PushNcCreatePoCost
export function PushNcCreatePoCost(data) {
  return request({
    url: 'erp/StockIoDoc/PushNcCreatePoCost',
    method: 'post',
    data: data
  })
}

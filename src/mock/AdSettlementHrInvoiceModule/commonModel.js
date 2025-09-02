/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2022-12-18 16:37:17
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\PurchaseSupplierGoods\commonModel.js
 * Think first, Program later
 */

const modelData = {
  isShowOperationBtn: true,
  'isOtherOrderStatusCode': [0],
  'orderStatusCode': 'zt_order_status',
  modular_key: 'ad_settlement_invoice_jjflow',
  list: {
    'goToDetailPath': '/hr/advertising/AdvertisingInvoiceDetail',
    queryName: 'GetAdSettlementInvoiceList',
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false
  }
}

export default modelData

/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-11-16 15:55:32
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\ShareInventoryInternalTrade\commonModel.js
 * Think first, Program later
 */
// 换货单处理单
const modelData = {
  'DocModel': 'ErpaExchangeOrder',
  'isShowDetailMultiTabsContainer': false,
  list: {
    'queryName': 'ExchangeOrder',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/erp/commonForm/stocktaking/ErpaExchangeOrderDetail',
    orderStatusCode: 'status',
    'isShowOperationBtn': false
  },
  detail: {
    'queryName': 'ExchangeOrder',
    isShowRevokeBtnGroup: false,
    isShowApproveBtnGroup: false,
    isShowOrderOprBtn: false,
    detailList: {
      'queryName': 'DetailList',
      functionMethod: 'ErpaExchangeOrder.GetDetailList',
      isCanDel: false,
      isShowCheckbox: false,
      'isShowDetailPager': true
    }
  }
}

export default modelData

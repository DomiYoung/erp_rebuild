/*
 * @Author:
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2023-08-10 10:31:58
 * @LastEditors: WangQi
 * @Description:
 */

const modelData = {
  'DocModel': 'ProductExcessInvent',
  'moduleName': 'erp',
  'editIsShowDetailList': false,
  isShowDetailMultiTabsContainer: false,
  'detailIsShowDetailList': false,
  'isShowDetailEditBtn': true,
  'isShowOperationBtn': true,
  list: {
    'queryName': 'GetProductExcessInventList',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/erp/commonForm/stockcontrol/ProductExcessInvent'
  },
  detail: {
    'queryName': 'ProductExcessInvent',
    isShowRevokeBtnGroup: false,
    isShowApproveBtnGroup: false,
    isAlwaysShowEditBtn: true,
    isShowOrderOprBtn: false
  }
}

export default modelData

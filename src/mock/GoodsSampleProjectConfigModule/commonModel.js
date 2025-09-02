/*
 * @Author:
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-07-21 09:59:58
 * @LastEditors: WangQi
 * @Description:
 */

const modelData = {
  'DocModel': 'GoodsSampleProjectConfigModule',
  'moduleName': 'nc',
  'editIsShowDetailList': false,
  isShowDetailMultiTabsContainer: false,
  'detailIsShowDetailList': false,
  'isShowDetailEditBtn': true,
  'isShowOperationBtn': true,
  list: {
    'queryName': 'GetGoodsSampleProjectConfigList',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/nc/commonForm/finance/GoodsSampleProjectConfigModule'
  },
  detail: {
    'queryName': 'GetGoodsSampleProjectConfigById',
    isShowRevokeBtnGroup: false,
    isShowApproveBtnGroup: false,
    isAlwaysShowEditBtn: true,
    isShowOrderOprBtn: false
  }
}

export default modelData

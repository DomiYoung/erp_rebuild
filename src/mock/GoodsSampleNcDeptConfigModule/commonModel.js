/*
 * @Author:
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-07-20 15:32:08
 * @LastEditors: WangQi
 * @Description:
 */

const modelData = {
  'DocModel': 'GoodsSampleNcDeptConfigModule',
  'moduleName': 'nc',
  'editIsShowDetailList': false,
  isShowDetailMultiTabsContainer: false,
  'detailIsShowDetailList': false,
  'isShowDetailEditBtn': true,
  'isShowOperationBtn': true,
  list: {
    'queryName': 'GetGoodsSampleDeptConfigList',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/nc/commonForm/finance/GoodsSampleNcDeptConfigModule'
  },
  detail: {
    'queryName': 'GetGoodsSampleDeptConfigList',
    isShowRevokeBtnGroup: false,
    isShowApproveBtnGroup: false,
    isAlwaysShowEditBtn: true,
    isShowOrderOprBtn: false
  }
}

export default modelData

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-06-28 14:02:32
 */
const modelData = {
  'DocModel': 'ProductPersonConfig',
  'detailIsShowDetailList': false,
  'moduleName': 'erp',
  isShowDetailMultiTabsContainer: false,
  isShowOperationBtn: false,
  list: {
    'queryName': 'GetProductPersonConfig',
    'goToDetailPath': '/erp/commonForm/cstore/ProductPersonlConfigDetail'
  },
  detail: {
    'queryName': 'GetProductPersonConfig',
    isAlwaysShowEditBtn: true
  }
}

export default modelData

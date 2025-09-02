/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2022-12-18 16:36:25
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\PurchaseSupplierGoods\commonModel.js
 * Think first, Program later
 */

const modelData = {
  'moduleName': 'hr',
  isShowOperationBtn: false,
  list: {
    'goToDetailPath': '/hr/advertising/AdPublishDetail',
    queryName: 'GetAdPublishList',
    isShowCheckbox: true, // 是否显示复选按钮
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false
  },
  detail: {
    queryName: 'GetAdPublishById',
    isAlwaysShowEditBtn: true,
    innerIsCustomBackPath: true,
    innerCustomBackPath: '',
    detailList: {
      queryName: 'GetAdPublicPromoteListById'
    }
  }
}

export default modelData

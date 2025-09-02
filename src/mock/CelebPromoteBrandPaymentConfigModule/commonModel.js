
/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2022-01-26 16:08:54
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'CelebPromoteBrandPaymentConfigModule',
  'moduleName': 'celeb', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailMultiTabsContainer': false, // 是否展示详情右侧选项卡
  list: {
    queryName: 'GetCelebPromoteBrandPaymentConfigList',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/celeb/commonForm/kolPurchase/CelebPromoteBrandPaymentConfigModule?type=3' // 去详情页面 传递的参数
  },
  detail: {
    queryName: 'GetCelebPromoteBrandPaymentConfigList',
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    'innerCustomBackPath': '/celeb/commonList/kolPurchase/CelebPromoteBrandPaymentConfigModule'
  }

}
export default modelData

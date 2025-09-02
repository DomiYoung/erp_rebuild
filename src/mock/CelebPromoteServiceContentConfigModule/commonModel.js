/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2021-12-31 17:37:57
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 服务管理
  'DocModel': 'CelebPromoteServiceContentConfigModule',
  'moduleName': 'celeb', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowDetailPreNextBtn': false, // 是否显示上下页
  'isShowNetWork': false, // 是否显示关系网
  'isShowDetailMultiTabsContainer': false,
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'CelebPromoteServiceContentConfigPageList',
    'isCanEditTable': false, // 是否显示勾选框
    'isShowContextmenu': true, // 是否展示右键弹框
    isNeedGetUserPower: false,
    'isNeedSaveListQuery': true,
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/celeb/commonForm/kolPurchase/CelebPromoteServiceContentConfigModule?type=3'
  },
  'detail': {
    'queryName': 'CelebPromoteServiceContentConfigById',
     isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
  }

}
export default modelData

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-31 13:48:30
 */
const modelData = {
  //  广告商申请授信
  'DocModel': 'VendorCreditList',
  orderStatusCode: 'audit_status',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'modular_key': 'vendor_credit_jjflow', // 详情列表审批流modular_key
  isShowOperationBtn: false,
  list: {
    'queryName': 'GetHrOrganList',
    'goToDetailPath': '/hr/commonForm/advertising/applyCreditDetail', // 去详情页面 传递的参数
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false
  },
  detail: {
    'queryName': 'GetCredit',
    isNeedBackListAfterSq: true, // 审批后是否需要返回列表
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    log: {
      table: 'vendor_credit_tbl'
    }
  }
}

export default modelData

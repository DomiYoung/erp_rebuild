/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-13 14:26:18
 */
const modelData = {
  'DocModel': 'AdSettlementModule',
  'moduleName': 'hr',
  modular_key: 'ad_settlement_jjflow',
  isShowOperationBtn: true,
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isOtherOrderStatusCode': [0],
  'orderStatusCode': 'zt_order_status',
  list: {
    'queryName': 'GetAdSettlementList',
    'isCanEditTable': true,
    'goToDetailPath': '/hr/commonForm/advertising/adSettlementDetail', // 去详情页面 传递的参数
    'isOtherOrderStatusCode': [0],
    'orderStatusCode': 'settlement_status',
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false
  },

  detail: {
    'queryName': 'GetAdSettlementById',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    isShowBackBtn: true, // 是否显示退回按钮
    detailList: {
      'queryName': 'GetAdSettlementDetailList',
      'queryPageSize': 999999
    },
    log: {
      table: 'ad_settlement_tbl'
    }
  }
}

export default modelData

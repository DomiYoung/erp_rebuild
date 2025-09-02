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
  // 对账申请单
  'DocModel': 'SalesSuggestRetailPrice',
  'moduleName': 'sales', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  'isOtherOrderStatusCode': [0, 30],
  'isShowDetailEditBtn': true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowDetailPreNextBtn': false, // 是否显示上下页
  'isShowNetWork': false, // 是否显示关系网
  'modular_key': 'suggest_sell_price_jjflow', // 审批流
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'GetSuggestRetailPricePageList',
    'isCanEditTable': false, // 是否显示勾选框
    'isShowContextmenu': true, // 是否展示右键弹框
    isNeedGetUserPower: true,
    'isNeedSaveListQuery': true,
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/sales/commonForm/priceSystem/SalesSuggestRetailPrice?type=3'

  },
  'detail': {
    'queryName': 'GetSuggestRetailPriceDetail',
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    'isShowApproveBtnGroup': true, // 是否显示审核按钮
    'isShowOrderOprBtn': true, // 详情是否显示操作按钮
    'isNeedBackListAfterSq': true, // 审批后是否需要返回列表
    isShowBackBtn: true, // 是否显示退回按钮
    operationBtnConfig: [
      {
        type: 'delete',
        isShow: true,
        otherConfig: [{
          field: 'status',
          name: '删除',
          value: 0,
          op: '=' // 操作符
        }]
      },
      {
        type: 'copy',
        isShow: true,
        otherConfig: [{
          field: 'status',
          name: '审批',
          value: 0,
          op: '!=' // 操作符
        }]
      }
    ],
    'tabs': { // 右侧标签页显示相关
      needShowTabsName: [
        'operationLog',
        'checkLog',
        'reviewProcess',
        'approveAndComment'
      ]
    },
    'log': {
      'table': 'sales_suggest_retail_price_tbl' // 操作日志
    }
  }

}
export default modelData

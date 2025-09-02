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
  'DocModel': 'PromotionPlanModule',
  'moduleName': 'celeb', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  'isOtherOrderStatusCode': [10],
  'isShowDetailEditBtn': true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowDetailPreNextBtn': false, // 是否显示上下页
  'isShowDetailMultiTabsContainer': false, // 是否展示详情右侧选项卡
  'isShowNetWork': false, // 是否显示关系网
  'modular_key': 'jjFlowCelebPromotePackageKey', // 审批流
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'GetList',
    'isCanEditTable': false, // 是否显示勾选框
    'isShowContextmenu': true, // 是否展示右键弹框
    'isNeedGetUserPower': true,
    'isNeedSaveListQuery': true,
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/celeb/commonForm/kolPurchase/PromotionPlanModule?type=3'
  },
  'detail': {
    'queryName': 'GetList',
     'isShowOrderOprBtn': true, // 详情是否显示操作按钮
     // 是否进行详情表头处理
    'isHandleDetailHeader': true,
    // 表头信息
    'functionMethod': 'CelebPromoteProject_GetList',
     operationBtnConfig: [
      {
        type: 'delete',
        isShow: false,
        otherConfig: []
      }
    ],
  }

}
export default modelData

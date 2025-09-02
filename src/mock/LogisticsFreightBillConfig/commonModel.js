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
  'DocModel': 'LogisticsFreightBillConfig',
  'moduleName': 'nc', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'logistics_expense_status', // 详情列表需要用到的不固定的单据状态字段code
  'isShowDetailEditBtn': false, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowDetailPreNextBtn': false, // 是否显示上下页
  'isShowNetWork': false, // 是否显示关系网
  'isOtherOrderStatusCode': [0],
  'modular_key': 'logistics_freight_bill_jjflow', // 审批流
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'GetLogisticsFreightEstimateList',
    'isCanEditTable': true, // 是否显示勾选框
    'isShowContextmenu': true, // 是否展示右键弹框
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'isShowOrderDelBtn': false, // 显示删除
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/nc/commonForm/repertory/LogisticsFreightBillConfig?type=3'

  },
  'detail': {
    'queryName': 'GetLogisticsFreightEstimateData',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    'isShowApproveBtnGroup': true, // 是否显示审核按钮
    'isShowOrderOprBtn': false, // 详情是否显示操作按钮
    'isNeedBackListAfterSq': true, // 审批后是否需要返回列表
    isShowBackBtn: false // 是否显示退回按
  }

}
export default modelData

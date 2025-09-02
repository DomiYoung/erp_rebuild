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
  'DocModel': 'TmsClaimRule',
  'moduleName': 'nc', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  isShowDetailEditBtn: true, // 详情时是否需要显示编辑按钮
  'isShowOperationBtn': false, // 不删除
  list: {
    'isShowContextmenu': true, // 是否展示右键弹框
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'isShowOrderDelBtn': false, // 显示删除
    queryName: 'TmsClaimRule',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/nc/commonForm/finance/TmsClaimRuleDetail'
  },
  detail: {
    queryName: 'TmsClaimRule',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    'innerCustomBackPath': '/nc/commonList/finance/TmsClaimRuleList'
  }

}
export default modelData

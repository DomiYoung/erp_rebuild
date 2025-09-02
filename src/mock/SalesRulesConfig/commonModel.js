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
  'DocModel': 'SalesRulesConfig',
  'moduleName': 'erp',
  isShowOperationBtn: false,
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  'isShowContextmenu': false, // 是否展示右键弹框
  list: {
    'queryName': 'GetSalesRulesConfig',
    'isShowContextmenu': true, // 是否展示右键弹框
    'isShowOrderShowBtn': false // 是否显示查看按钮
  }
}

export default modelData

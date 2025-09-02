/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2024-09-03 17:44:42
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\mock\PlannedOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'SalesCustomerCategory',
  'moduleName': 'sales',
  isShowOperationBtn: false,
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  'isShowContextmenu': false, // 是否展示右键弹框
  list: {
    'queryName': 'SalesCustomerCategoryList',
    'isShowContextmenu': true, // 是否展示右键弹框
    'isShowOrderShowBtn': false // 是否显示查看按钮
  }
}

export default modelData

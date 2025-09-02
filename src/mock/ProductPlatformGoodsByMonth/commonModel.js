/*
 * @Author: etong
 * @Date: 2023-06-20 11:25:35
 * @LastEditTime: 2023-06-29 18:08:16
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\ProductPlatformGoodsByMonth\commonModel.js
 * Think first, Program later
 */

const modelData = {
  'DocModel': '',
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    isShowContextmenu: true,
    'isShowOrderShowBtn': false // 是否显示查看按钮
  },
  detail: {}
}

export default modelData

/*
 * @Descripttion: 出入库明细数据
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-10-18 14:29:47
 */
const modelData = {
  'DocModel': 'WarehouseStockConfig',
  'moduleName': 'erp',
  isShowDetailMultiTabsContainer: false,
  isShowOperationBtn: false,
  list: {
    'queryName': 'GetStockStatusConfigPageList',
    'isCanEditTable': false, // 是否显示勾选框
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'isShowOrderDelBtn': false, // 不显示删除
    'isShowContextmenu': true, // 是否展示右键弹框
  }
}

export default modelData

/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2023-08-31 13:40:08
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\PurchaseSupplierGoods\commonModel.js
 * Think first, Program later
 */

const modelData = {
  // 服务管理
  'DocModel': 'AmsWorkstationModule',
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': false, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowDetailPreNextBtn': false, // 是否显示上下页
  'isShowNetWork': false, // 是否显示关系网
  'isShowDetailMultiTabsContainer': false,
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'GetAmsWorkstationList',
    'isCanEditTable': false, // 是否显示勾选框
    'isShowContextmenu': true, // 是否展示右键弹框
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    isNeedGetUserPower: false,
    'isNeedSaveListQuery': true
  }
}
export default modelData


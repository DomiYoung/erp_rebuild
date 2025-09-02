/*
 * @Author: etong
 * @Date: 2021-08-10 11:05:59
 * @LastEditTime: 2022-05-30 13:52:44
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\StockInOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 自贸达入库列表
  'DocModel': 'AmsWorkBuildingsModule',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'moduleName': 'erp', // 后端业务模块
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'isShowOperationBtn': true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'queryName': 'GetAmsWorkBuildingsList',
    'isCanEditTable': false, // 是否可以编辑 展示selection
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'isShowOrderDelBtn': true, // 显示删除
    'isShowContextmenu': true, // 是否展示右键弹框
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/erp/commonForm/administration/AmsWorkBuildingsModule' // 去详情页面 传递的参数
  },
  detail: {
    'queryName': 'GetAmsWorkBuildingsList',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    detailList: {
      'queryName': 'GetAmsWorkBuildingsDetailList',
      functionMethod: 'GetAmsWorkBuildingsDetailList',
      'isShowDetailPager': false, // 是否显示明细列表分页器
      'queryPageSize': 999, // 页面条数
      'queryPageNo': 1, // 页码
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    }
  }
}

export default modelData

/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-08-25 17:23:21
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\PettyCash\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 备用金打款
  'DocModel': 'PettyCashRemittance',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'moduleName': 'nc', // 后端业务模块
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'isShowOperationBtn': true, // 是否显示删除按钮
  'isOtherOrderStatusCode': [0],
  'orderStatusCode': 'is_paid',
  list: {
    'queryName': 'PettyCashRemittance',
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/finance/PettyCashRemittanceDetail',
    'isCanEditTable': true
  },
  detail: {
    'queryName': 'PettyCashRemittance',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    detailList: {
    }

  }
}

export default modelData

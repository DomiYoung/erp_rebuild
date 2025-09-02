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
  'DocModel': 'UserSystemPermissions',
  'moduleName': 'sso', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'isShowOperationBtn': false,
  // 'isShowOperationBtn': true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    // 'isShowOrderDelBtn': false, // 显示删除
    'isShowContextmenu': true, // 是否展示右键弹框
    'isCanEditTable': true,
    queryName: 'UserSystemPermissionsList',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/sso/commonForm/system/UserSystemPermissions'
  },
  detail: {
    queryName: 'UserSystemPermissionsList',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    'innerCustomBackPath': '/sso/commonList/system/UserSystemPermissionsList',
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    log: {
      table: 'user_system_permissions_mapping'
    }
  }

}
export default modelData

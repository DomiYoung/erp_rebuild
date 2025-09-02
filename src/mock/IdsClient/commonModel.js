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
  'DocModel': 'IdsClient',
  'moduleName': 'sso', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  'isShowOperationBtn': true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'isShowNetWork': false, // 是否显示关系网
  list: {
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'isShowContextmenu': true, // 是否展示右键弹框
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    queryName: 'IdsClientList',
    'goToDetailPath': '/system/IdsClientDetail'
  },
  detail: {
    queryName: 'IdsClientList',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    'innerCustomBackPath': '/sso/commonList/system/IdsClientList',
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    log: {
      table: 'ids_client_tbl'
    }
  }

}
export default modelData

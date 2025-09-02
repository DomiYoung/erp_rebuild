/*
 * @Author: etong
 * @Date: 2022-03-17 13:38:23
 * @LastEditTime: 2022-03-17 15:48:48
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\AbnormalPackageOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 账单导入页面
  'DocModel': 'AbnormalPackageOrder',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'moduleName': 'recon', // 后端业务模块
  'orderStatusCode': 'recon_status', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  isShowNetWork: false, // 是否显示关系网
  list: {
    isCanEditTable: true,
    queryName: 'GetAbnormalPackages'
  },
  detail: {
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isShowOrderOprBtn: true, // 详情是否显示操作按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    operationBtnConfig: [
      {
        type: 'delete',
        isShow: true,
        otherConfig: []
      }
    ], // 详情界面是否展示操作栏按钮[删除][导出]
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    detailList: {
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: 'brand_leader_mapping_tbl'
    }
  }
}
export default modelData

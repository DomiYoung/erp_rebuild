/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-05-30 11:08:54
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BrandLeaderOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'BrandLeaderOrder',
  moduleName: 'erp', // 模块名称
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  isShowNetWork: false, // 是否显示关系网
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    queryName: 'GetBrandLeaderUserPageList', // 查询表名
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/erp/commonForm/brandLeader/BrandLeaderOrder?type=3' // 去详情页面 传递的参数
  },
  detail: {
    queryName: 'GetBrandLeaderUserPageList', // 查询表名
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

/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-05-30 13:55:40
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\QtStockoutApplyOrder\commonModel.js
 * Think first, Program later
 */

const modelData = {
  // 其他出库申请单
  'DocModel': 'QtStockoutApplyOrder',
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'orderStatusCode': 'doc_status', // 详情列表需要用到的不固定的单据状态字段code
  'isOtherOrderStatusCode': [0],
  'modular_key': 'qtstockout_apply_order_jjflow', // 详情列表审批流modular_key
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'queryName': 'QtStockoutApplyOrder.GetList', // 列表查询接口
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/erp/commonForm/businessInventoryManagement/qtStockoutApplyOrder' // 去详情页面 传递的参数
  },
  detail: {
    'queryName': 'QtStockoutApplyOrder.GetList', // 列表查询接口
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    isShowOrderOprBtn: true, // 详情是否显示操作按钮
    operationBtnConfig: [{
      type: 'copy',
      isShow: true
    }],
    'tabs': { // 右侧标签页显示相关
      needShowTabsName: [
        'operationLog',
        'checkLog',
        'reviewProcess',
        'approveAndComment'
      ]
    },
    detailList: {
      'queryName': 'QtStockoutApplyOrder.GetDetailList', // 列表查询接口
      functionMethod: 'QtStockoutApplyOrder.erp_qtstockout_order_detail_tbl.GetPageList',
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: 'erp_qtstockout_order_tbl'
    }
  }
}

export default modelData

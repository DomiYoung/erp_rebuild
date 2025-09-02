/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2021-12-31 17:37:57
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 服务管理
  'DocModel': 'ErpDisassemblyOrder',
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  'isOtherOrderStatusCode': [0],
  'isShowDetailEditBtn': true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowDetailPreNextBtn': false, // 是否显示上下页
  'isShowNetWork': false, // 是否显示关系网
  'modular_key': 'erp_disassembly_order_jjflow', // 审批流
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'GetErpDisassemblyOrderList',
    'isCanEditTable': false, // 是否显示勾选框
    'isShowContextmenu': true, // 是否展示右键弹框
    isNeedGetUserPower: false,
    'isNeedSaveListQuery': true,
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/erp/commonForm/supplyChain/ErpDisassemblyOrder?type=3', // 详情路由
    'isShowBottomPopover': true // 是否展示底部弹框
  },
  detailList: {
    activeTabName: 'detail', // 默认选中tab
    docModel: 'ErpDisassemblyOrder', // 详情数据模型
    activeList: [{
      label: '拆卸单品详情', // 选项卡名称
      name: 'detail' // 选项卡名称
    },
    {
      label: '出库详情',
      name: 'outOrder'
    },
    {
      label: '入库详情',
      name: 'inOrder'
    }],
    detailApiList: {
      detail: 'GetErpDisassemblyOrderDetail',
      outOrder: 'GetErpDisassemblyStockoutDetail',
      inOrder: 'GetErpDisassemblyStockinDetail'
    }
  },
  'detail': {
    'queryName': 'GetErpDisassemblyOrderList',
    isShowOrderOprBtn: true, // 详情是否显示操作按钮
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    'isShowApproveBtnGroup': true, // 是否显示审核按钮
    'isNeedBackListAfterSq': true, // 审批后是否需要返回列表
    isShowBackBtn: true, // 是否显示退回按钮
    'tabs': { // 右侧标签页显示相关
      needShowTabsName: [
        'operationLog',
        'checkLog',
        'reviewProcess',
        'approveAndComment'
      ]
    },
    'log': {
      'table': 'erp_disassembly_order_tbl' // 操作日志
    }
  }
}
export default modelData

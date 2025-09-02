const modelData = {
  // 存货明细
  'DocModel': 'ZtcTransferInventoryDisposalDT',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'moduleName': 'nc', // 后端业务模块
  'orderStatusCode': 'approval_status', // 详情列表需要用到的不固定的单据状态字段code
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  list: {
    'isCanEditTable': false, // 是否可以编辑 展示selection
    'queryName': 'ZtcTransferInventoryDisposalDetail',
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '' // 去详情页面 传递的参数
  },
  detail: {
    'queryName': '',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    detailList: {
      'queryName': '',
      functionMethod: '',
      isCanDel: false, // 删除 批量删除
      'isShowDetailPager': false, // 是否显示明细列表分页器
      queryPageSize: 99999,
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: 'erp_stockout_order_tbl'
    }
  }
}

export default modelData

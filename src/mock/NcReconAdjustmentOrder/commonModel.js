const modelData = {
  // 运费调整单详情
  'DocModel': 'NcReconAdjustmentOrder',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'moduleName': 'recon', // 后端业务模块
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  // 'isOtherOrderStatusCode':[0,40], // 详情时去编辑按钮根据状态判断显示
  'modular_key': 'nc_freight_adjustment_jjflow', // 详情列表审批流modular_key
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: false, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowOperationBtn': false, // 是否显示删除按钮
  list: {
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/recon/commonForm/NcReconAdjustment/NcReconAdjustmentOrder' // 去详情页面
    // 'queryName': ''
  },

  detail: {
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    queryName: 'NcReconAdjustmentById',
    operationBtnConfig: [
      // {
      //   type: 'delete',
      //   isShow: true,
      //   otherConfig: []
      // }
    ], // 详情界面是否展示操作栏按钮[删除][导出]
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    detailList: {
      functionMethod: 'NcReconAdjustmentDetailsOrder.df_adjustment_detail_tbl.GetPageList',
      isCanDel: false, // 删除 批量删除
      'isShowDetailPager': true, // 是否显示明细列表分页器
      isShowCheckbox: false, // 是否显示复选按钮
      queryName: 'NcReconAdjustmentDetailsOrder'
    },

    log: {
      table: 'df_adjustment_tbl'
    }
  }
}

export default modelData

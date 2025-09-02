const modelData = {
  //  授信申请
  'DocModel': 'QuotaApplication',
  orderStatusCode: 'status',
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  list: {
    isShowContextmenu: true,
    'queryName': 'QuotaApplication',
    'goToDetailPath': '/finance/creditApplyDetail' // 去详情页面 传递的参数
  },
  detail: {
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    queryName: 'QuotaApplication',
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    }
  }
}

export default modelData

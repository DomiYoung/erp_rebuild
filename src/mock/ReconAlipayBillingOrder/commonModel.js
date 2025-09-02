
const modelData = {
  'DocModel': 'ReconAlipayBillingOrder',
  'moduleName': 'recon', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': false, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': false, // 详情时是否需要显示编辑按钮
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'queryName': 'ReconAlipayBillingOrderGetList',
    'isShowContextmenu': true,
  },
  detail: {}
}

export default modelData

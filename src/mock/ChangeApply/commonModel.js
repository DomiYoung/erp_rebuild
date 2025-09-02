
const modelData = {
  // Spu
  'DocModel': 'ChangeApply',
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'modular_key': 'product_series_jjflow,product_spu_jjflow,brand_jjflow,product_list_jjflow,product_material_mrp_jjflow', // 详情列表审批流modular_key
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    isShowContextmenu: true,
    'queryName': 'GetChangeApply'
  },
  detail: {}
}

export default modelData


const modelData = {
  // 年度采购申请
  'DocModel': 'PurchaseApplicationYearOrder',
  'moduleName': 'doc', // 后端业务模块
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  list: {
    'isCanEditTable': true
  },
  detail: {
    detailList: {
      functionMethod: 'PuchaseYear.erp_purchase_application_year_tbl.GetPageList',
      isShowCheckbox: true, // 是否显示复选按钮
      queryPageSize: 99999
    }

  }
}

export default modelData

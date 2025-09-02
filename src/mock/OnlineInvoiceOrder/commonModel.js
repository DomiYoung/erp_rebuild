/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: your name
 * @LastEditTime: 2022-05-30 14:49:17
 */
const modelData = {
  //  账单配置明细
  'DocModel': 'OnlineInvoiceOrder',
  'moduleName': 'invoice',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowOperationBtn': false, // 是否显示删除按钮
  list: {
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/nc/commonForm/toolBox/BillUploadRuleDetail', // 去详情页面 传递的参数
    'queryName': 'ErpaInvoiceApplicationOnlineList',
    'isCanEditTable': true, // 是否可以编辑 展示selection
    'isShowOrderShowBtn': false, // 是否展示查看按钮
    isAutoQuery: false, // 是否自动查询
  },
  detail: {
    'queryName': 'BillUploadRule',
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog'],
    },
    detailList: {
      // functionMethod: 'CgSupplyPriceApprove.cg_supply_price_approve_detail_tbl.GetPageList',
      // isShowCheckbox: true, // 是否显示复选按钮
      // queryPageSize: 99999,
      'queryName': 'BillUploadRuleDetail',
    },
    log: {
      table: 'nc_billupload_field_enumeration_tbl',
    },
  },
}

export default modelData

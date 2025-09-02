// NC处理进度
const modelData = {
  'DocModel': 'JdReplenish',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': 'jd_replenish_jjflow', // 详情列表审批流modular_key
  'isOtherOrderStatusCode': [0],
  'isShowDetailEditBtn': true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'moduleName': 'erp',
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowNetWork: false, // 是否显示关系网
  isShowOperationBtn: false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'queryName': 'GetJdReplenishList',
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'isCanEditTable': false, // 是否可以编辑 展示selection
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/erp/commonForm/Jd/JdReplenish?type=3' // 去详情页面 传递的参数

  },
  detail: {
    'queryName': 'GetJdReplenishList',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    isAlwaysShowEditBtn: false,
    'tabs': { // 右侧标签页显示相关
      needShowTabsName: [
        'operationLog',
        'checkLog',
        'reviewProcess',
        'approveAndComment'
      ]
    },
    log: {
      table: 'jd_replenish_tbl'
    }
  }

}
export default modelData

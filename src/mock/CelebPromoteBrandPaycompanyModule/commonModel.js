const modelData = {
  // 品牌与付款公司
  'DocModel': 'CelebPromoteBrandPaycompanyModule',
  'moduleName': 'celeb', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailMultiTabsContainer': false, // 是否展示详情右侧选项卡
  list: {
    'queryName': 'GetCelebPromoteBrandPaycompanyList',
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/celeb/commonForm/kolPurchase/CelebPromoteBrandPaycompanyModule?type=3' // 去详情页面 传递的参数
  },
  detail: {
    queryName: 'GetCelebPromoteBrandPaycompanyList',
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    'innerCustomBackPath': '/celeb/commonList/kolPurchase/CelebPromoteBrandPaycompanyModule'
  }
}

export default modelData

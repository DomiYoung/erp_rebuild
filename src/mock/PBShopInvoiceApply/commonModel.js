/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2024-07-02 17:14:54
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\mock\AllList\commonModel.js
 * Think first, Program later
 */

const modelData = {
  // 库存计划
  'DocModel': 'PBShopInvoiceApply',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'moduleName': 'recon', // 后端业务模块
  isShowOperationBtn: false,
  list: {
    'isCanEditTable': true, // 是否可以编辑 展示selection
    'queryName': 'GetPBShopReconApplyList',
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '' // 去详情页面 传递的参数
  },
  detail: {

  }
}

export default modelData

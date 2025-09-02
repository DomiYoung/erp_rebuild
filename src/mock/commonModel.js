/*
 * @Author: etong
 * @Date: 2021-07-08 13:42:22
 * @LastEditTime: 2021-07-27 15:50:44
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\commonModel.js
 * Think first, Program later
 */
const modelMockDataObj = {
  'BondedTaxBillReconApplyOrder': {
    'DocModel': 'BondedTaxBillReconApplyOrder',
    'editIsShowDetailList': true, // 编辑时是否显示明细列表
    'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
    'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
    'modular_key': 'recon-apply-receipt', // 详情列表审批流modular_key
    isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
    isShowDetailPreNextBtn: false, // 是否显示上下页
    isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
    list: {
      'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
      'goToDetailParams': {}, // 去详情页面 传递的参数
      'goToDetailPath': '/commonForm/BondedTaxBillReconApplyOrder', // 去详情页面 传递的参数
      config: []
    },
    detailList: {
      isCanDel: true, // 删除 批量删除
      isShowCheckbox: true // 是否显示复选按钮
    }

  },
  'BondedTaxBillReconOrder': {
    'DocModel': 'BondedTaxBillReconOrder',
    'editIsShowDetailList': false, // 编辑时是否显示明细列表
    'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
    'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
    'modular_key': '', // 详情列表审批流modular_key
    isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
    isShowDetailPreNextBtn: false, // 是否显示上下页
    isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
    list: {
      'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
      'goToDetailParams': {}, // 去详情页面 传递的参数
      'goToDetailPath': '/commonForm/BondedTaxBillReconOrder' // 去详情页面 传递的参数
    },
    detailList: {
      isCanDel: true, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    }
  },
  // 品牌授权管理
  'BrandAuthApplicationOrder': {
    'DocModel': 'BrandAuthApplicationOrder',
    'editIsShowDetailList': false, // 编辑时是否显示明细列表
    'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
    'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
    list: {
      'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
      'goToDetailParams': {}, // 去详情页面 传递的参数
      'goToDetailPath': '/brand/brandAuthorizationInformation' // 去详情页面 传递的参数
    },
    detailList: {
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: 'product_authorization_tbl'
    }
  },
  // 品牌授权一览
  'BrandAuthApplicationList': {
    'DocModel': 'BrandAuthApplicationList',
    'editIsShowDetailList': false, // 编辑时是否显示明细列表
    'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
    'orderStatusCode': 'status_name', // 详情列表需要用到的不固定的单据状态字段code
    list: {
      'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
      'goToDetailParams': {}, // 去详情页面 传递的参数
      'goToDetailPath': '/brand/brandAuthorizationInformation' // 去详情页面 传递的参数
    },
    detailList: {
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: 'product_authorization_tbl'
    }
  },
  // 品牌授权模板
  'BrandAuthTemplate': {
    'DocModel': 'BrandAuthTemplate',
    'editIsShowDetailList': true, // 编辑时是否显示明细列表
    'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
    'isShowDetailEditBtn': false, // 详情时是否需要显示编辑按钮
    list: {
      'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
      'goToDetailParams': {}, // 去详情页面 传递的参数
      'goToDetailPath': '/commonForm/BrandAuthTemplate' // 去详情页面 传递的参数
    },
    detailList: {
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    }
  }
}

export default modelMockDataObj

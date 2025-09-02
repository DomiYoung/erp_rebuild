/*
 * @Author: etong
 * @Date: 2021-08-10 11:05:59
 * @LastEditTime: 2022-05-30 11:01:10
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BrandAuthTemplate\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 品牌授权模板
  'DocModel': 'BrandAuthTemplate',
  'moduleName': 'brdms',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'isShowDetailMultiTabsContainer': false,
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/brdms/commonForm/brandAuthTem/BrandAuthTemplate' // 去详情页面 传递的参数
  },
  detail: {
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    detailList: {
      functionMethod: 'BrandAuthTemplate.brand_authorization_name_history_tbl.GetPageList',
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: ''
    }
  }
}

export default modelData

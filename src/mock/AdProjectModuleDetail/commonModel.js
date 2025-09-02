/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-30 16:36:46
 */
const modelData = {
  'DocModel': 'AdProjectModule',
  'moduleName': 'hr',
  isShowOperationBtn: true,
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  list: {
    'queryName': 'GetAdProjectList',
    'goToDetailPath': '/hr/commonForm/advertising/AdProjectModule' // 去详情页面 传递的参数
  },
  detail: {
    'queryName': 'GetAdProjectById',
    'isShowDetailsByTabs': true, // 是否以多标签页显示明细数据
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    log: {
      table: 'ad_project_tbl'
    }
  }
}

export default modelData

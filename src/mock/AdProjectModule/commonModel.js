/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-17 16:32:00
 */
const modelData = {
  'DocModel': 'AdProjectModule',
  'moduleName': 'hr',
  isShowOperationBtn: true,
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表

  list: {
    'queryName': 'GetAdProjectList',
    'goToDetailPath': '/hr/commonForm/advertising/AdProjectModule', // 去详情页面 传递的参数
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false
  },

  detail: {
    'queryName': 'GetAdProjectById',
    'isShowDetailsByTabs': true, // 是否以多标签页显示明细数据
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: true // 详情是否一直显示编辑按钮
  }
}

export default modelData

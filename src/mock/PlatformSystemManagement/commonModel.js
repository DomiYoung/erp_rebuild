/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-17 16:12:04
 */
const modelData = {
  'DocModel': 'PlatformSystemManagement',
  'moduleName': 'erp',
  isShowOperationBtn: false,
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isOtherOrderStatusCode': [10],
  'orderStatusCode': 'status',
  list: {
    'queryName': 'PlatformSystemManagementList',
    'goToDetailPath': '/erp/commonForm/product/PlatformSystemManagement' // 去详情页面 传递的参数
  },

  detail: {
    'queryName': 'PlatformSystemManagementList',
    'innerCustomBackPath': '/product/portList',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    log: {
      table: 'platform_system_management_tbl'
    }
  }
}

export default modelData

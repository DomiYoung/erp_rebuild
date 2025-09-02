/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-08-08 16:45:52
 * @LastEditors: your name
 * @LastEditTime: 2023-11-29 15:15:45
 */
const modelData = {
  // Sku
  'DocModel': 'SkuStandardQuotation',
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'modular_key': '', // 详情列表审批流modular_key
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    isShowContextmenu: false,
    'queryName': 'GetSKuStandardQuotation',
    'isNeedSaveListQuery': true // 是否需要缓存列表查询条件
  },
  detail: {}
}

export default modelData

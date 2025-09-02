/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-01-04 16:40:13
 * @LastEditors: WangQi
 * @LastEditTime: 2023-10-09 14:40:15
 */

const modelData = {
  // Spu
  'DocModel': 'ProductSPU',
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    isShowContextmenu: true,
    'queryName': 'GetProductSPU',
    'isNeedSaveListQuery': true // 是否需要缓存列表查询条件
  },
  detail: {}
}

export default modelData

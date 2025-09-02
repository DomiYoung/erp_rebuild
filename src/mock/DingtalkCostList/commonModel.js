/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-05-30 11:18:37
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DingtalkCostList\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'DingtalkCostList',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: false, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  isShowNetWork: false, // 是否显示关系网
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'operationTopBtnList': [], // 顶部操作按钮组 如推送 生成下游单据等
    rightOperationBtnConfig: [], // 列表、详情界面是否展示操作栏按钮[删除][导出]
    'isCanEditTable': false, // 是否可以编辑 展示selection
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/finance/costAllocation' // 去详情页面 传递的参数
  },
  detail: {
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    operationBtnConfig: [], // 详情界面是否展示操作栏按钮[删除][导出]
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    detailList: {
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: ''
    }
  }
}
export default modelData

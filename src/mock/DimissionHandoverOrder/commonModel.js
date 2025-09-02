/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-05-30 11:12:47
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DimissionHandoverOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'DimissionHandoverOrder',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': 'dimission_user_apply', // 详情列表审批流modular_key
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  isShowNetWork: false, // 是否显示关系网
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/doc/commonForm/transferApproval/DimissionHandoverOrder' // 去详情页面 传递的参数
  },
  detail: {
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    detailList: {
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: 'user_dimission_handover_tbl'
    }
  }
}
export default modelData

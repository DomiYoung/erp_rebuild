/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2021-12-13 16:47:09
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\CelebrityPromotedAccountConfig\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // sku保质期
  'DocModel': 'CelebrityPromotedAccountConfig',
  'moduleName': 'crm', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  isShowNetWork: false, // 是否显示关系网
  isShowOperationBtn: true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/crm/commonForm/hrtgAccount/CelebrityPromotedAccountConfig', // 去详情页面 传递的参数
    config: []
  },
  detail: {
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isShowOrderOprBtn: true, // 详情是否显示操作按钮
    isAlwaysShowEditBtn: true, //
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    operationBtnConfig: [
      {
        type: 'delete',
        isShow: true,
        otherConfig: [

        ]
      }
    ], // 详情界面是否展示操作栏按钮[删除][导出]
    detailList: { // 明细列表
      functionMethod: '', // 明细方法名 获取自定义表头
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: 'celebrity_promoted_account_config_tbl'
    }
  }

}
export default modelData

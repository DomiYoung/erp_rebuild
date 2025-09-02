/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-02 20:30:07
 */
const modelData = {
  //  采购供货价审批
  'DocModel': 'CgSupplyPriceApprove',
  'moduleName': 'erp',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  orderStatusCode: 'status',
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'modular_key': 'csupply_price_approve_jjflow', // 详情列表审批流modular_key
  isShowOperationBtn: false,
  list: {
    queryName: 'CgSupplyPriceApproveGetPageList',
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/erp/commonForm/purchaseSettlement/cgSupplyPriceApprove' // 去详情页面 传递的参数
  },
  detail: {
    isNeedBackListAfterSq: true, // 审批后是否需要返回列表
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    isShowOrderOprBtn: true,
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    operationBtnConfig: [{
      type: 'copy',
      isShow: true,
      otherConfig: [{
        field: 'status',
        name: '单据状态',
        value: 20,
        op: '=' // 操作符
      }]
    }], // 详情界面是否展示操作栏按钮[删除][导出]
    queryName: 'CgSupplyPriceApproveMainGetSingle',
    detailList: {
      queryName: 'CgSupplyPriceApproveDetailGetList',
      functionMethod: 'CgSupplyPriceApproveDetailGetList',
      isShowCheckbox: true, // 是否显示复选按钮
      queryPageSize: 99999
    },
    log: {
      table: 'cg_supply_price_approve_tbl'
    }
  }
}

export default modelData

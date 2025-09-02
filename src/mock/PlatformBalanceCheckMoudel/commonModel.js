
/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2024-03-28 17:01:31
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'PlatformBalanceCheckMoudel',
  'moduleName': 'celeb', // 后端业务模块
  'modular_key': 'plateform_balance_adjustment', // 详情列表审批流modular_key
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'isShowContextmenu': true, // 是否展示右键弹框
    'goToDetailRouteName': '',
    'isNeedSaveListQuery': true,
    'goToDetailParams': {},
    queryName: 'GetPlatformBalanceCheckPageList',
    'goToDetailPath': '/platformRecharge/PlatformBalanceCheckMoudelDetail?type=3' // 去详情页面 传递的参数
  },
  detail: {
    queryName: 'GetBalanceAdjustmentList',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    isShowOrderOprBtn: true,
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    operationBtnConfig: [{
      type: 'copy',
      isShow: true
    }],
    log: {
      'table': 'celeb_platform_balance_adjustment_tbl' // 操作日志
    }
  }

}
export default modelData

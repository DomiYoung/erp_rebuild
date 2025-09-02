/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-07-05 10:57:41
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\NCRefundError\commonModel.js
 * Think first, Program later
 */

const modelData = {
  // TK单异常处理
  'DocModel': 'NCRefundError',
  'isShowSelection': true,
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'orderStatusCode': 'doc_status', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': 'qtstockin_apply_order_jjflow', // 详情列表审批流modular_key
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'NCRefundErrorGetPageList'
  },
  'detail': {
    'isShowRevokeBtnGroup': true, // 是否显示撤回按钮
    'isShowApproveBtnGroup': true, // 是否显示审核按钮
    'isAlwaysShowEditBtn': true, // 详情是否一直显示编辑按钮
    'isShowOrderOprBtn': false, // 详情是否显示操作按钮
    'tabs': { // 右侧标签页显示相关
      'needShowTabsName': []
    },
    'detailList': {
      // 'functionMethod': 'QtStockinApplyOrder.erp_qtstockin_order_detail_tbl.GetPageList',
      'isCanDel': false, // 删除 批量删除
      'isShowCheckbox': false // 是否显示复选按钮
    },
    'log': {
      'table': 'erp_qtstockin_order_tbl'
    }
  }
}

export default modelData

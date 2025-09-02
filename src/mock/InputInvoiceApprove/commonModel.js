/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2024-09-03 17:44:42
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\mock\PlannedOrder\commonModel.js
 * Think first, Program later
 */

const modelData = {
  'DocModel': 'InputInvoiceApprove',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'orderStatusCode': 'approve_status', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': 'input_invoice_handover_jjflow', // 详情列表审批流modular_key
  list: {
    'isCanEditTable': true, // 是否展示selection
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: true,
    'queryName': 'GetInputInvoiceList',
    'goToDetailPath': '/invoice/InputInvoiceApproveDetail'
  },
  detail: {
    queryName: 'GetInputInvoiceData',
    log: {
      table: 'erp_input_invoice_handover_list_tbl'
    },
    detailList: {
      queryName: 'GetInputInvoiceDetailList',
      isShowCheckbox: true, // 是否显示复选按钮
      queryPageSize: 99999
    }

  }
}

export default modelData

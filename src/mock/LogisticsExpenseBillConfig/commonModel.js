/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-06 17:10:52
 */
const modelData = {
  'DocModel': 'LogisticsExpenseBillConfig',
  'modular_key': 'storage_logistics_expense_jjflow',
  'isShowOperationBtn': false,
  'isShowDetailPreNextBtn': true,
  'detailIsShowDetailList': false,
  list: {
    'isShowOrderShowBtn': true,
    'isCanEditTable': true,
    'queryName': 'GetLogisticsExpenseBillList',
    'goToDetailPath': '/repertory/LogisticsExpenseBillConfigDetail'
  },
  detail: {
    innerCustomBackPath: '/repertory/LogisticsExpenseBillConfig',
    tabs: {
      needShowTabsName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog']
    },
    queryName: 'GetLogisticsExpenseBillDetailList',
    log: {
      table: 'nc_storage_logistics_expense_bill_tbl'
    }
  }
}

export default modelData

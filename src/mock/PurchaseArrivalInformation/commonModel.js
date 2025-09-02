/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: your name
 * @LastEditTime: 2022-05-31 17:35:35
 */
const modelData = {
  //  到货单
  'DocModel': 'PurchaseArrivalInformation',
  orderStatusCode: 'status',
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    isShowContextmenu: true,
    'queryName': 'GetPurchaseArrivalInformation'
  },
  detail: {
    'queryName': 'GetPurchaseArrivalInformation',
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    detailList: {
      'queryName': 'PurchaseArrivalInformationDetail',
      isCanDel: true, // 删除 批量删除
      isShowCheckbox: true // 是否显示复选按钮
    },
    log: {
      table: 'erp_purchase_arrival_information_tbl'
    }
  }
}

export default modelData

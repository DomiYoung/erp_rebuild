/*
 * @Descripttion:
 * @Author: jiayi
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: your name
 * @LastEditTime: 2022-05-31 17:35:35
 */
const modelData = {
  //  到货单明细
  'DocModel': 'PurchaseArrivalInformationDetailList',
  orderStatusCode: 'status',
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    isShowContextmenu: false,
    'queryName': 'GetPurchaseArrivalInformationDetailList'
  }
}

export default modelData

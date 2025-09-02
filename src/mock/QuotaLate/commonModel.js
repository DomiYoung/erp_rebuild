/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-06-09 13:16:36
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-31 13:48:13
 */
const modelData = {
  //  授信申请
  'DocModel': 'QuotaLate',
  orderStatusCode: 'status',
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    isShowContextmenu: false,
    'queryName': 'QuotaLate',
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false
  }
}

export default modelData

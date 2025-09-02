/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-17 16:32:00
 */
const modelData = {
  'DocModel': 'CelebKolFinanceSettlementCloseConfigModule',
  'moduleName': 'celeb',
  isShowOperationBtn: false,
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  list: {
    'queryName': 'GetCelebKolFinanceSettlementCloseConfigList',
    'goToDetailPath': '/celeb/commonForm/kolPurchase/CelebKolFinanceSettlementCloseConfigModule?type=3', // 去详情页面 传递的参数
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false
  },

  detail: {
    'queryName': 'GetCelebKolFinanceSettlementCloseConfigList',
    isAlwaysShowEditBtn: true // 详情是否一直显示编辑按钮
  }
}

export default modelData

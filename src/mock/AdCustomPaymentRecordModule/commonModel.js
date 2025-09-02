/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2023-08-31 13:51:32
 * @LastEditors: WangQi
 * @Description: 广告收款认领
 * @FilePath: \oak\src\mock\AdCustomPaymentRecordModule\commonModel.js
 * Think first, Program later
 */

const modelData = {
  'moduleName': 'hr',
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  isShowOperationBtn: false,
  detail: {
    detailList: {
      queryName: 'GetAdPaymentFinanceList',
      queryPageSize: 99999
    },
    'queryName': 'GetAdPaymentRecordById'
  },
  list: {
    'goToDetailPath': '/hr/commonForm/advertising/AdCustomPaymentRecordDetail',
    queryName: 'GetAdPaymentRecordList',
    isShowCheckbox: true, // 是否显示复选按钮
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false
  }
}

export default modelData

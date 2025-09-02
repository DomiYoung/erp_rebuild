/*
 * @Author: etong 样品下单税费凭证
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-07-14 17:10:11
 * @LastEditors: WangQi
 * @Description:
 */

const modelData = {
  'DocModel': 'SampleOrderVoucherDetailModule',
  'moduleName': 'nc',
  'editIsShowDetailList': false,
  isShowDetailMultiTabsContainer: false,
  'detailIsShowDetailList': false,
  'isShowDetailEditBtn': true,
  'orderStatusCode': 'status',
  'isShowOperationBtn': false,
  list: {
    'queryName': 'GetSampleVoucherDetailList',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/nc/commonForm/finance/SampleOrderVoucherDetailModule?type=1'
  },
  detail: {
    'queryName': 'GetSampleVoucherDetailById',
    isShowRevokeBtnGroup: false,
    isShowApproveBtnGroup: false,
    isAlwaysShowEditBtn: false,
    isShowOrderOprBtn: false,
    tabs: {
      needShowTabsName: []
    }
  }
}

export default modelData

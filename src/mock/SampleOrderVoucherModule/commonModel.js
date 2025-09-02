/*
 * @Author: etong 样品下单税费凭证
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-07-18 17:16:57
 * @LastEditors: WangQi
 * @Description:
 */

const modelData = {
  'DocModel': 'SampleOrderVoucherModule',
  'moduleName': 'nc',
  'editIsShowDetailList': true,
  isShowDetailMultiTabsContainer: false,
  'detailIsShowDetailList': true,
  'isShowDetailEditBtn': true,
  'orderStatusCode': 'status',
  'isShowOperationBtn': false,
  list: {
    'queryName': 'GetSampleVoucherPushList',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/nc/commonForm/finance/SampleOrderVoucherModule'
  },
  detail: {
    'queryName': 'GetSampleVoucherPushById',
    isShowRevokeBtnGroup: false,
    isShowApproveBtnGroup: false,
    isAlwaysShowEditBtn: true,
    isShowOrderOprBtn: false,
    tabs: {
      needShowTabsName: []
    },
    detailList: {
      'queryName': 'GetSampleVoucherPushDetailList',
      functionMethod: 'Jinjia.NC.API.Voucher.GetSampleVoucherPushDetailList',
      isCanDel: false,
      isShowCheckbox: false,
      'isShowDetailPager': true
    }
  }
}

export default modelData

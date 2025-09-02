/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2023-08-31 13:51:14
 * @LastEditors: WangQi
 * @Description: 钉钉/飞书&合同关系列表
 * @FilePath: \oak\src\mock\AdDingtalkContractRelationModule\commonModel.js
 * Think first, Program later
 */

const modelData = {
  isShowOperationBtn: false,
  'detailIsShowDetailList': false,
  'isShowDetailMultiTabsContainer': false,
  'moduleName': 'hr',
  list: {
    queryName: 'GetAdDingtalkContractRelationList',
    'isNeedSaveListQuery': true,
    'isShowContextmenu': false,
    isNeedGetUserPower: false
  },
  detail: {
    'queryName': 'AdDingtalkContractRelationById'
  }
}

export default modelData

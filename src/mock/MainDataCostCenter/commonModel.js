/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2023-10-09 15:35:35
 * @LastEditors: WangQi
 * @Description:
 */

const modelData = {
  'DocModel': 'MainDataCostCenter',
  orderStatusCode: 'status',
  isShowDetailMultiTabsContainer: true,
  list: {
    queryName: 'GetCostCenterList',
    'goToDetailPath': '/basicData/erp/commonForm/mainDataCostCenterDetail',
    isShowContextmenu: true,
    'isNeedSaveListQuery': true // 是否需要缓存列表查询条件
  }
}

export default modelData

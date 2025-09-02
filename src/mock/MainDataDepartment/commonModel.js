/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2023-08-31 14:52:55
 * @LastEditors: WangQi
 * @Description:
 */

const modelData = {
  'DocModel': 'MainDataDepartment',
  orderStatusCode: 'status',
  isShowDetailMultiTabsContainer: true,
  list: {
    queryName: 'GetDepartmentList',
    'goToDetailPath': '/basicData/erp/commonForm/departmentListDetail',
    isShowContextmenu: true,
    'isNeedSaveListQuery': true // 是否需要缓存列表查询条件
  }
}

export default modelData

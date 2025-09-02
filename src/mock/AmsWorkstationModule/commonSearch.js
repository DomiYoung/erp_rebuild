/*
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-01-04 19:39:55
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '人员姓名',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'userId',
      'placeholder': '人员姓名',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '工位名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'workstation_name',
      'placeholder': '工位名称'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetAmsWorkstationList'
    }
  }
}

export default searchData

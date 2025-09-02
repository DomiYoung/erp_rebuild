/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-10-21 09:46:38
 * @LastEditors: WangQi
 * @LastEditTime: 2021-11-29 14:08:56
 */
const searchData = {
  'DocModel': 'BrandLeaderOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '32',
      'dataSourceCode': 'GetBrandInfo'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '负责人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'leader_id',
      'placeholder': '负责人',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '成品采购',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'purchase_user_id',
      'placeholder': '成品采购',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/brandLeader/BrandLeaderOrder?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  log: {
    table: 'brand_leader_mapping_tbl'
  }
}

export default searchData

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-11 14:57:04
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-11 15:30:24
 */
// 主数据-成本中心
const searchData = {
  'DocModel': 'MainDataCostCenter',
  'isShowMore': false,
  'searchHeaderList': [{
    'type': 'input',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'cost_center_no',
    'placeholder': '成本中心编码'
  },
  {
    'type': 'input',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'cost_center_name',
    'placeholder': '成本中心名称'
  },
  {
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'label': '',
    'width': '150px',
    'value': '',
    'subtype': 'select',
    'clearable': true, // 只对单选下拉起效果
    'filterable': true,
    'key': 'cost_center_type',
    'placeholder': '成本中心类型',
    'dataSourceCode': 'cost_center_type'
  },
  {
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'label': '',
    'width': '150px',
    'value': '',
    'subtype': 'select',
    'clearable': true, // 只对单选下拉起效果
    'filterable': true,
    'key': 'status',
    'placeholder': '状态',
    'dataSourceCode': 'sku_status'
  }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetCostCenterList'
    },
    isCreateCheck: true,
    createOptions: {
      url: '/basicData/erp/commonForm/mainDataCostCenterDetail?type=1' // 将要前往的路径
    }
  }
}

export default searchData

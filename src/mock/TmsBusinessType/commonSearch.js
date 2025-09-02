/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-03-08 19:25:15
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'TmsBusinessType',
  'isShowMore': false,
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/finance/TmsBusinessType?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'TmsBusinessType'
    }
  },
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'label': '流水类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '流水类型',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'tms_bank_statements_type',
      'dataSourreId': '25',
      'dataSourceCode': 'tms_bank_statements_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '分类',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '分类',
      'class': 'filter-item',
      'key': 'tms_classification',
      'dataSourreId': '39',
      'dataSourceCode': 'tms_classification',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '业务类型',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '业务类型',
      'class': 'filter-item',
      'key': 'tms_business_type',
      'dataSourreId': '39',
      'dataSourceCode': 'GetTmsBusinessClassification',
      sort: 0
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

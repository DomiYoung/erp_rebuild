/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'PlatformFlowMoudel',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '150px',
      'label': '投放工具',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'tool_no',
      'placeholder': '投放工具',
      'dataSourreId': '129',
      'dataSourceCode': 'GetAllTool'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '150px',
      'label': '是否处理',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '是否处理',
      'dataSourreId': '129',
      'dataSourceCode': 'common_bool'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'value': '',
      'label': '源表名',
      'subtype': 'text',
      'key': 'table_name',
      'class': 'filter-item',
      'placeholder': '源表名',
      'clearable': true
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'label': '创建时间起',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'create_time_begin',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'label': '创建时间止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'create_time_end',
      sort: 0
    }

  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetPlatformFlowMessageList'
    }
  }
}

export default searchData

/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2021-09-29 15:24:17
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DocTrademarkOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'DocTrademarkOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'label': '',
      'value': '',
      'subtype': 'text',
      'key': 'applicant',
      'class': 'filter-item',
      'placeholder': '申请人名称',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '',
      'value': '',
      'subtype': 'text',
      'key': 'trademark',
      'class': 'filter-item',
      'placeholder': '商标',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '',
      'value': '',
      'subtype': 'text',
      'key': 'category',
      'class': 'filter-item',
      'placeholder': '类别',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '',
      'value': '',
      'subtype': 'text',
      'key': 'registration_no',
      'class': 'filter-item',
      'placeholder': '注册号',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'key': 'brand',
      'class': 'filter-item',
      'placeholder': '品牌',
      'clearable': true
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/doc/commonForm/brandRecordList/DocTrademarkOrder?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  log: {
    table: 'doc_trademark_tbl'
  }
}

export default searchData

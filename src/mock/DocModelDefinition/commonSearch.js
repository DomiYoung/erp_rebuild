/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-05-27 16:21:34
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DocModelDefinition\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'DocModelDefinition',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'label': '单据名称',
      'subtype': 'text',
      'value': '',
      'placeholder': '单据名称',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'id',
      'remote': true,
      'filterable': true,
      'dataSourceCode': 'GetDocModel',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'label': '单据编码',
      'value': '',
      'subtype': 'text',
      'key': 'doc_model',
      'class': 'filter-item',
      'placeholder': '单据编码',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '头表',
      'value': '',
      'subtype': 'text',
      'key': 'head_tbl',
      'class': 'filter-item',
      'placeholder': '头表',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '明细表',
      'value': '',
      'subtype': 'text',
      'key': 'detail_tbl',
      'class': 'filter-item',
      'placeholder': '明细表',
      'clearable': true
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/bsc/commonForm/docModelDefinitionConfig/DocModelDefinition?type=1' // 将要前往的路径
    }
  }
}

export default searchData

/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-05-26 14:42:09
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\SqlConfigHead\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'SqlConfigHead',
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
      'key': 'query_model_id',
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
      'label': '查询别名',
      'value': '',
      'subtype': 'text',
      'key': 'query_name',
      'class': 'filter-item',
      'placeholder': '查询别名',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '查询唯一码',
      'value': '',
      'subtype': 'text',
      'key': 'query_code',
      'class': 'filter-item',
      'placeholder': '查询唯一码',
      'clearable': true
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/bsc/commonForm/sqlConfigHeadConfig/SqlConfigHead?type=1' // 将要前往的路径
    }
  }
}

export default searchData

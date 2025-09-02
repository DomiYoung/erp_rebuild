/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-05-26 15:06:18
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DocFieldTranslate\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'DocFieldTranslate',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'label': '动态表头',
      'subtype': 'text',
      'value': '',
      'placeholder': '动态表头',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'master_id',
      'remote': true,
      'filterable': true,
      'dataSourceCode': 'GetFieldConfByFunc',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'label': '表头KEY',
      'value': '',
      'subtype': 'text',
      'key': 'function_method',
      'class': 'filter-item',
      'placeholder': '表头KEY',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '转换列源字段',
      'value': '',
      'subtype': 'text',
      'key': 'source_field',
      'class': 'filter-item',
      'placeholder': '转换列源字段',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '转换目标字段',
      'value': '',
      'subtype': 'text',
      'key': 'target_field',
      'class': 'filter-item',
      'placeholder': '转换目标字段',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '转换方法服务',
      'value': '',
      'subtype': 'text',
      'key': 'transform_service',
      'class': 'filter-item',
      'placeholder': '转换方法服务',
      'dataSourceCode': 'transform_service_type',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'label': '转换列源分类1',
      'value': '',
      'subtype': 'text',
      'key': 'source_field_type_one',
      'class': 'filter-item',
      'placeholder': '转换列源分类1',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'label': '转换列源分类2',
      'value': '',
      'subtype': 'text',
      'key': 'source_field_type_two',
      'class': 'filter-item',
      'placeholder': '转换列源分类2',
      'clearable': true
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/bsc/commonForm/docFieldTranslateConfig/DocFieldTranslate?type=1' // 将要前往的路径
    }
  }
}

export default searchData

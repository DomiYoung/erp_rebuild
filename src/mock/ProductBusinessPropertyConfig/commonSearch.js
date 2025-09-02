/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-03-26 11:10:03
 */
const searchData = {
  'DocModel': 'ProductBusinessPropertyConfig',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'month',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '日期',
      'clearable': true,
      'class': 'filter-item',
      'key': 'date',
      sort: 0
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '一级类目',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'first_category',
      'placeholder': '一级类目',
      'dataSourceCode': 'GetBusinessProperty_first'
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '二级类目',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'second_category',
      'placeholder': '二级类目',
      'dataSourceCode': 'GetBusinessProperty_second'
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '三级类目',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'third_category',
      'placeholder': '三级类目',
      'dataSourceCode': 'GetBusinessProperty_third'
    }

  ],
  searchButton: {
    createOptions: {
      url: '/erp/commonForm/cstore/ProductBusinessPropertyConfigDetail'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetProductPropertyConfig'
    }
  }
}

export default searchData

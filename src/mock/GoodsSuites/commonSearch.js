/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-25 10:31:03
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'suite_no',
      'placeholder': '请输入组合装编码'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'suite_name',
      'placeholder': '请输入组合装名称'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'short_name',
      'placeholder': '请输入组合装简称'
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择标记',
      'key': 'warning_state',
      'dataSourceCode': 'suites_warning_state',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择高亮原因',
      'key': 'warning_reason',
      'dataSourceCode': 'suites_warning_reason',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'label': '创建时间起',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_from',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'label': '创建时间止',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_end',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      queryName: 'GetGoodsSuitesList'
    }
  }
}

export default searchData

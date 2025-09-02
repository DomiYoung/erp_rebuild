/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-11 14:57:04
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-06 13:25:21
 */
// 主数据-部门列表
const searchData = {
  'DocModel': 'MainDataDepartment',
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'department_id',
      'placeholder': '部门编码'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'name',
      'placeholder': '部门名称'
    },
    {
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
      'type': 'date',
      'subtype': 'date',
      'label': '同步时间起',
      'value': '',
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '同步时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'async_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'label': '同步时间止',
      'value': '',
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '同步时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'async_time_end',
      sort: 0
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
    },
    {
      'type': 'switch',
      'appearance': 'checkbox',
      'span': '6',
      'class': 'filter-item',
      'label': '未维护成本中心',
      'true-label': '1',
      'false-label': '0',
      'value': '0',
      'multiple': false,
      'clearable': true,
      'width': '180px',
      'key': 'is_not_set'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetDepartmentList'
    },
    isCreateCheck: false
  }
}

export default searchData

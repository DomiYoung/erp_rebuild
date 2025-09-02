/*
 * @Descripttion: 广告商授信列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-11 16:37:05
 */
const searchData = {
  'DocModel': 'VendorCreditList',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'name',
      'placeholder': '公司名称'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '授信模式',
      'class': 'filter-item',
      'key': 'credit_type',
      'dataSourceCode': 'credit_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '授信状态',
      'class': 'filter-item',
      'key': 'credit_audit_status',
      'dataSourceCode': 'credit_audit_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'bpm_approval_status',
      'dataSourceCode': 'bpm_approval_status',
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
      'width': '150px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '授信截止日期起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'begin_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '授信截止日期止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_time',
      'width': '150px',
      sort: 0
    }
  ],
  searchButton: {
    exportOptions: {
      'queryName': 'GetHrOrganList'
    }
  },
  searchList: {

  }

}

export default searchData

/*
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-01-04 19:39:55
 */
const searchData = {
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'acceptance_no',
      'placeholder': '验收单号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'project_no',
      'placeholder': '项目号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'finance_income_no',
      'placeholder': '推广号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'finance_id',
      'placeholder': '推广id'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'project_name',
      'placeholder': '广告名称'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      remote: true,
      'placeholder': '广告商',
      'class': 'filter-item',
      'key': 'vendor_id',
      'keyName': 'vendor_name',
      'dataSourceCode': 'GetKolCompanyList',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      remote: true,
      'placeholder': '红人',
      'class': 'filter-item',
      'key': 'celebrity_id',
      'keyName': 'celebrity_name',
      'dataSourceCode': 'GetCelebrityByConditionForRemote',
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
      'placeholder': '审批状态',
      'key': 'bpm_approval_status',
      'dataSourceCode': 'bpm_approval_status',
      sort: 0
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetAdAcceptanceList'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'select',
        'span': '12',
        'label': '收款状态',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '收款状态',
        'key': 'vendor_pay_status',
        'dataSourceCode': 'ad_vendor_pay_status',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'label': '广告商发票状态',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '广告商发票状态',
        'key': 'vendor_invoice_status',
        'dataSourceCode': 'blue_operation_status',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'month',
        'span': '12',
        'label': '入账时间起',
        'value': '',
        'format': 'yyyy-MM-01',
        'value-format': 'yyyy-MM-01',
        'placeholder': '入账时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_accepted_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'month',
        'span': '12',
        'value': '',
        'label': '入账时间止',
        'format': 'yyyy-MM-01',
        'value-format': 'yyyy-MM-31',
        'placeholder': '入账时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'end_accepted_time',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'label': '对接人',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择对接人',
        'key': 'transact_user_id',
        'dataSourceCode': 'GetAdsTransactor',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'label': '执行人',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择执行人',
        'key': 'exec_user_id',
        'dataSourceCode': 'GetAdsTransactor',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'label': '创建人',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'create_user_name',
        'placeholder': '创建人'
      }

    ]
  }
}

export default searchData

const searchData = {
  // 账户余额调整单列表
  'DocModel': 'BalanceAdjustmentModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '调整单号',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'adjust_no',
      'placeholder': '调整单号'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '状态',
      'clearable': true,
      'filterable': true,
      'class': 'filter-item',
      'key': 'status',
      'dataSourceCode': 'celeb_plateform_adjust_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '系统账户编号',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'system_account_no',
      'placeholder': '系统账户编号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '系统账户名',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'system_account_name',
      'placeholder': '系统账户名'
    },
    {
      'type': 'select',
      'span': '6',
      'label': 'adjust_type',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '调整类型',
      'clearable': true,
      'filterable': true,
      'class': 'filter-item',
      'key': 'adjust_type',
      'dataSourceCode': 'celeb_plateform_adjust_type',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'month',
      'span': '6',
      'label': '调整日期',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '调整日期',
      'clearable': true,
      'class': 'filter-item',
      'key': 'adjust_date',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '创建人',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建充值账户调整单',
      url: '/celeb/commonForm/platformRecharge/BalanceAdjustmentModule?type=1' // 将要前往的路径

    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '160px',
    'inline': false,
    'formItemList': [
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_begin',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '创建时间止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'create_time_end',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '备注',
        'value': '',
        'subtype': 'textarea',
        'clearable': true,
        'key': 'remark',
        'placeholder': '备注'
      }

    ]
  }
}
export default searchData

const searchData = {
  // 账户余额调整单列表
  'DocModel': 'PlatformBalanceCheckSystemFlowMoudel',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'label': '账户类型',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'account_type',
      'placeholder': '账户类型'
    },
    {
      'type': 'select',
      'span': '4',
      'width': '100px',
      'label': '收支类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '收支类型',
      'clearable': true,
      'filterable': true,
      'class': 'filter-item',
      'key': 'fun_type_value',
      'dataSourceCode': 'FlowInorOutType',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'label': '交易类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '交易类型',
      'clearable': true,
      'filterable': true,
      'class': 'filter-item',
      'key': 'flow_type_value',
      'dataSourceCode': 'FlowTransactionType',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'label': '平台账户id',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'platform_account_id',
      'placeholder': '平台账户id'
    },
    {
      'type': 'date',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'label': '交易日期起',
      'value': '',
      'subtype': 'date',
      'clearable': true,
      'key': 'begin_flow_date',
      'placeholder': '交易日期起',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd'
    },
    {
      'type': 'date',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'label': '交易日期止',
      'value': '',
      'subtype': 'date',
      'clearable': true,
      'key': 'end_flow_date',
      'placeholder': '交易日期止',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd'
    }
  ],
  searchButton: {
    isCreateCheck: false,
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
        'label': '记账时间起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '记账时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_flow_datetime',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '记账时间止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '记账时间止',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'end_flow_datetime',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'width': '100%',
        'label': '平台账户名称',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'platform_account_name',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'width': '100%',
        'label': '原单据编号',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'source_no',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '操作人',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'user_name',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '备注',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'summary',
        'placeholder': '请填写'
      }
    ]
  }
}
export default searchData

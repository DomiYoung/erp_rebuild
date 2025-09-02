const searchData = {
  'DocModel': 'DingtalkCostList',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '钉钉/飞书类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'process_name',
      'placeholder': '钉钉/飞书类型',
      'dataSourreId': '43',
      'dataSourceCode': 'BaseDataIntDocDingtalkType1'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'width': '180px',
      'span': '6',
      'label': '钉钉/飞书发起时间起',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '钉钉/飞书发起时间起',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'width': '180px',
      'span': '6',
      'label': '钉钉/飞书发起时间止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '钉钉/飞书发起时间止',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_time_end',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '钉钉/飞书状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '钉钉/飞书状态',
      'dataSourreId': '44',
      'dataSourceCode': 'BaseDataDocDingtalkInstanceType1'
    },
    {
      'type': 'input',
      'span': '12',
      'label': '',
      'value': '',
      'subtype': 'text',
      'key': 'business_id',
      'class': 'filter-item',
      'placeholder': '钉钉/飞书单号',
      'clearable': true
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '12',
      'label': '',
      'value': '',
      'subtype': 'text',
      'key': 'initiator',
      'class': 'filter-item',
      'placeholder': '创建人',
      'clearable': true
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '12',
      'label': '',
      'value': '',
      'subtype': 'text',
      'key': 'form_component_values',
      'class': 'filter-item',
      'placeholder': '关键字',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '结算状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'cost_clearing_status',
      'placeholder': '结算状态',
      'dataSourreId': '45',
      'dataSourceCode': 'BaseDataIntDocDingtalkClearingType'
    },
    {
      'type': 'date',
      'width': '150px',
      'subtype': 'month',
      'span': '6',
      'label': '结算月份',
      'value': '',
      'placeholder': '结算月份',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'key': 'cost_clearing_month',
      sort: 0
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '12',
      'label': '备注',
      'value': '',
      'subtype': 'text',
      'key': 'remark',
      'class': 'filter-item',
      'placeholder': '备注',
      'clearable': true
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/finance/costAllocation?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  log: {
    table: 'doc_trademark_tbl'
  }
}

export default searchData

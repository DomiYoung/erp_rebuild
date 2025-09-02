const searchData = {
  // TK单异常处理
  'DocModel': 'NCRefundError',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth() + 1) + '-' + new Date().getDate(),
      'width': '150px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '业务时间开始',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'business_time_from',
      'sort': 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'label': 'nc生成结束',
      'span': '6',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth() + 1) + '-' + new Date().getDate(),
      'width': '150px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '业务时间结束',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'business_time_to',
      'sort': 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态',
      'value': '0',
      'width': '130px',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'nc_refund_error_status',
      'dataSourceCode': 'tk_settlement_nc_refund_error_status',
      'sort': 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '店铺',
      'value': '',
      'width': '150px',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '店铺',
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'GetShopByUser',
      'sort': 0
    },
    // {
    //   'type': 'date',
    //   'subtype': 'month',
    //   'span': '6',
    //   'label': '处理结束月份',
    //   'value': new Date(),
    //   'width': '130px',
    //   'format': 'yyyy-MM',
    //   'value-format': 'yyyy-MM',
    //   'placeholder': '制单月份止',
    //   'clearable': true, // 只对单选下拉起效果
    //   'class': 'filter-item',
    //   'key': 'create_time_to',
    //   sort: 0
    // },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '退款类型',
      'width': '130px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'multiple': true,
      'key': 'pending_type',
      'placeholder': '退款类型',
      'dataSourceCode': 'tk_settlement_pending_type'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '异常类型',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'error_type',
      'placeholder': '异常类型',
      'dataSourceCode': 'tk_settlement_error_type'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '入库单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'order_no',
      'placeholder': '入库单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'TK单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'refund_no',
      'placeholder': 'TK单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'JY单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'trade_no',
      'placeholder': 'JY单号'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    'formItemList': [
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '修正后TK单号',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'modified_refund_no',
        'placeholder': '修正后TK单号'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '修正后JY单号',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'modified_trade_no',
        'placeholder': '修正后JY单号'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '修正后出库单号',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'modified_stockout_no',
        'placeholder': '修正后出库单号'
      }
    ]
  }

}

export default searchData

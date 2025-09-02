const formdata = {
  // 自贸达出库列表
  'DocModel': 'ZmdStockoutOrder',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': '店铺名称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'shop_name',
      disabled: true,
      'placeholder': '店铺名称'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '出库单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'textarea',
      'key': 'order_no',
      disabled: true,
      'placeholder': '出库单号'
    },

    {
      'type': 'input',
      'span': '6',
      'label': '状态',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'status_name',
      disabled: true,
      'placeholder': '状态'
    },

    {
      'type': 'input',
      'span': '6',
      'label': '仓库号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'warehouse_no',
      disabled: true,
      'placeholder': '仓库号'
    },

    {
      'type': 'input',
      'span': '6',
      'label': '仓库名称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'warehouse_name',
      disabled: true,
      'placeholder': '仓库名称'
    },
    // {
    //   'type': 'input',
    //   'span': '6',
    //   'label': '类型',
    //   'class': 'filter-item',
    //   'value': '',
    //   'subtype': 'text',
    //   'key': 'order_type_name',
    //   disabled: false,
    //   'placeholder': '类型'
    // },
    {
      'type': 'select',
      'span': '6',
      'label': '类型',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'order_type',
      'placeholder': '类型',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '53',
      'dataSourceCode': 'wdt_stockout_type'
    },

    {
      'type': 'input',
      'span': '6',
      'label': '原始单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'src_order_no',
      disabled: false,
      'placeholder': '原始单号'
    },

    {
      'type': 'input',
      'span': '6',
      'label': '备注',
      'class': 'filter-item',
      'value': '',
      'subtype': 'textarea',
      'key': 'remark',
      disabled: true,
      'placeholder': '备注'
    }

  ]

}

export default formdata

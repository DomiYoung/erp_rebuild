const formdata = {
  // 自贸达出库列表
  'DocModel': 'LogisticsCarrierManagement',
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
      'label': '原始单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'src_order_no',
      disabled: true,
      'placeholder': '原始单号'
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
      'label': '类型',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'order_type_name',
      disabled: true,
      'placeholder': '类型'
    }

  ]

}

export default formdata

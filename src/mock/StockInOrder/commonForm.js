const formdata = {
  // 自贸达入库列表
  'DocModel': 'StockInOrder',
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
      'label': '中台入库单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'order_no',
      disabled: true,
      'placeholder': '中台入库单号'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '入库状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      disabled: true,
      'key': 'status',
      'placeholder': '入库状态',
      'dataSourreId': '52',
      'dataSourceCode': 'refund_stockin_status4'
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
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '制单时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '制单时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      disabled: true,
      'key': 'stockin_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '入库创建时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '入库创建时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      disabled: true,
      'key': 'created_time',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': ' 源单据类别',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'order_type',
      'placeholder': ' 源单据类别',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '53',
      'dataSourceCode': 'zmd_stockin_type2'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '原始关联单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'src_order_no',
      disabled: false,
      'placeholder': '原始关联单号'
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

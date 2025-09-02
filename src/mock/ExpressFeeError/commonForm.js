const formdata = {
  // 品牌授权模板
  'DocModel': 'ExpressFeeError',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '账期',
      'value': '',
      'subtype': 'text',
      'key': 'finance_month',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '发货仓库',
      'value': '',
      'subtype': 'text',
      'key': 'warehouse_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '物流承运商',
      'value': '',
      'subtype': 'text',
      'key': 'logistics_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '预估失败单量',
      'value': '',
      'subtype': 'text',
      'key': 'error_count',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '失败原因',
      'value': '',
      'subtype': 'text',
      'key': 'error_meg',
      'disabled': true,
      'clearable': true
    }
  ]

}

export default formdata

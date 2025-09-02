const formdata = {
  // 品牌授权模板
  'DocModel': 'EstimateExpressFee',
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
      'key': 'financial_month',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '主体公司',
      'value': '',
      'subtype': 'text',
      'key': 'nc_org_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '物流供应商',
      'value': '',
      'subtype': 'text',
      'key': 'provider_name',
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
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'key': 'bill_status_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '订单数',
      'value': '',
      'subtype': 'text',
      'key': 'order_count',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '订单总额',
      'value': '',
      'subtype': 'text',
      'key': 'order_ntaxmny',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '订单不含税总额',
      'value': '',
      'subtype': 'text',
      'key': 'order_nmny',
      'disabled': true,
      'clearable': true
    }
  ]

}

export default formdata

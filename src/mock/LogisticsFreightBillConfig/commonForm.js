const formdata = {
  // 品牌授权模板
  'DocModel': 'LogisticsFreightBillConfig',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '账期',
      'value': '',
      'subtype': 'text',
      'key': 'process_month',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '主体公司',
      'value': '',
      'subtype': 'text',
      'key': 'provider_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '物流供应商',
      'value': '',
      'subtype': 'text',
      'key': 'company_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'key': 'logistics_expense_status_name',
      'disabled': true,
      'clearable': true
    },
    // {
    //   'type': 'select',
    //   'span': '6',
    //   'class': 'filter-item',
    //   'label': '主体公司',
    //   'value': '',
    //   'subtype': 'select',
    //   'clearable': true, // 只对单选下拉起效果
    //   'filterable': true,
    //   'key': 'org_code',
    //   'placeholder': '主体公司',
    //   'dataSourceCode': 'GetLogisticsCompanyList'
    // },
    // {
    //   'type': 'select',
    //   'span': '6',
    //   'class': 'filter-item',
    //   'label': '物流供应商',
    //   'width': '160px',
    //   'value': '',
    //   'subtype': 'text',
    //   'clearable': true, // 只对单选下拉起效果
    //   'filterable': true,
    //   'key': 'provider_code',
    //   'placeholder': '物流供应商',
    //   'dataSourreId': '53',
    //   'dataSourceCode': 'GetProvideIdList'
    // },
    // {
    //   'type': 'select',
    //   'span': '6',
    //   'class': 'filter-item',
    //   'label': '状态',
    //   'value': '',
    //   'subtype': 'text',
    //   'clearable': true, // 只对单选下拉起效果
    //   'filterable': true,
    //   'key': 'warehouse_no',
    //   'placeholder': '状态',
    //   'dataSourreId': '53',
    //   'dataSourceCode': 'GetAllWarehouses'
    // },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '发货仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '发货仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllWarehouses'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物流承运商',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_carrier_management_id',
      'placeholder': '物流承运商',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllLogisticsCarrierInfo'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '报价异常订单数',
      'value': '',
      'subtype': 'text',
      'key': 'amount_error',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '重量异常订单数',
      'value': '',
      'subtype': 'text',
      'key': 'weight_error',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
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
      'span': '6',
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
      'span': '6',
      'class': 'filter-item',
      'label': '帐单数',
      'value': '',
      'subtype': 'text',
      'key': 'statement_count',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '账单总额',
      'value': '',
      'subtype': 'text',
      'key': 'statement_ntaxmny',
      'disabled': true,
      'clearable': true
    }
  ]

}

export default formdata

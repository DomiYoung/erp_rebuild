const formdata = {
  // 自贸达入库列表
  'DocModel': 'FxSellerShopModule',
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
      'label': '店铺编码',
      'class': 'filter-item',
      'value': '',
      disabled: true,
      'subtype': 'text',
      'key': 'shop_code',
      'placeholder': '待生成'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '店铺状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'action_flag_all',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '店铺类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'shop_type',
      'dataSourreId': '25',
      'dataSourceCode': 'fx_shop_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '销售平台',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'sales_platform',
      'dataSourreId': '25',
      'dataSourceCode': 'platform_type',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '请选择销售平台'
        }
      ]
    },
    {
      'type': 'input',
      'span': '12',
      'label': '店铺名称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'shop_name',
      'placeholder': '请输入',
      'rules': [
        {
          'required': 'true',
          'message': '请输入店铺名称'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '店铺网名/昵称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'shop_nickname',
      'placeholder': '请输入'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '店铺等级',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'shop_level',
      'dataSourreId': '25',
      'dataSourceCode': 'shop_level',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'label': '店铺网址',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'shop_url',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '12',
      'label': '备注',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'remarks',
      'placeholder': '请输入'
    }

  ]

}

export default formdata

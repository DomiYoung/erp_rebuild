const formdata = {
  // 结算税率
  'DocModel': 'NcFreightProviderTaxRate',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '数据库名称',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'db_name',
      'placeholder': '请选择数据库名称',
      'dataSourreId': '79',
      'dataSourceCode': 'bsc_definition_db',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '模块',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'module',
      'placeholder': '请选择模块',
      'dataSourreId': '79',
      'dataSourceCode': 'bsc_definition_module',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },

    {
      'type': 'input',
      'span': '6',
      'label': '表名称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'table_name',
      'placeholder': '请输入表名称',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '主键',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'primary_key',
      'placeholder': '请输入主键',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },

    {
      'type': 'input',
      'span': '12',
      'label': '备注',
      'class': 'filter-item',
      'value': '',
      'subtype': 'textarea',
      'key': 'table_memo',
      'placeholder': '请输入内容'
    }

  ]

}

export default formdata

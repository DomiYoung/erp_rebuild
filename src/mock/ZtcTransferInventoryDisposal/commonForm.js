const formdata = {
  //  存货处理
  'DocModel': 'ZtcTransferInventoryDisposal',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '9',
      'label': '申请事由',
      'class': 'filter-item',
      'value': '',
      'key': 'apply_reason',
      'placeholder': '申请事由',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '9',
      'label': '处理件数',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'stockout_count',
      disabled: true,
      'placeholder': '处理件数',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },

    {
      'type': 'select',
      'span': '18',
      'label': '仓库类别',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'warehouse_type',
      'placeholder': '仓库类别',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '53',
      'dataSourceCode': 'ztc_warehouse_type',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },

    {
      'type': 'textarea',
      'span': '18',
      'label': '责任及赔偿情况',
      'class': 'filter-item',
      'value': '',
      'subtype': 'textarea',
      'key': 'memo',
      'placeholder': '责任及赔偿情况',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },

    {
      'type': 'file',
      'span': '18',
      'label': '附件',
      'value': '',
      'placeholder': '附件',
      'key': 'file_list',
      'maxFiles': 99,
      'acceptedFiles': '.xlsx,.xls,.doc,.docx,.pdf,.jpg,.gif,.png',
      'files': '',
      sort: 0
    }

  ]

}

export default formdata

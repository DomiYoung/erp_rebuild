const formdata = {
  // 品牌授权模板
  'DocModel': 'FcstApplication',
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
      'label': '申请状态',
      'value': '',
      'subtype': 'text',
      'key': 'status_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '发起人',
      'value': '',
      'subtype': 'text',
      'key': 'create_user_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'time',
      'span': '6',
      'class': 'filter-item',
      'label': '发起时间',
      'value': '',
      'subtype': 'text',
      'key': 'create_time',
      'disabled': true,
      'clearable': true,
      'valueFormat': 'yyyy-MM-dd HH:mm:ss'
    }
  ]

}

export default formdata

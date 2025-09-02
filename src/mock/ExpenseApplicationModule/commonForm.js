const formdata = {
  // 其他出库申请单
  'DocModel': 'ExpenseApplicationModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'file',
      'span': '6',
      'label': '附件',
      'value': '',
      'placeholder': '附件',
      'key': 'file_list',
      'maxFiles': 99,
      'acceptedFiles': '.doc,.docx',
      'files': '',
      sort: 0
    }
  ]

}

export default formdata

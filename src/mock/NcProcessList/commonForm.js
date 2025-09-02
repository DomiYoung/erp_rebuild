// NC处理进度
const formdata = {
  'DocModel': 'NcProcessList',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '8',
      'label': '描述',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'description',
      'placeholder': '描述',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '8',
      'label': '参考文档',
      'value': '',
      'subtype': 'text',
      'rows': '2',
      'class': 'filter-item',
      'clearable': true,
      'key': 'solution',
      'placeholder': '参考文档',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '8',
      'label': '总数量sql',
      'value': '',
      'subtype': 'textarea',
      'rows': '4',
      'clearable': true,
      'key': 'total_num_sql',
      'placeholder': '总数量sql',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '8',
      'label': '待处理sql',
      'value': '',
      'subtype': 'textarea',
      'rows': '4',
      'clearable': true,
      'key': 'pending_num_sql',
      'placeholder': '待处理sql',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    }

  ]
}
export default formdata

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-04-14 09:47:41
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-22 13:33:12
 */
const formdata = {
  'DocModel': 'PlatformSystemManagement',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [{
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '系统编号',
      'value': '',
      'subtype': 'text',
      'key': 'platform_code',
      'disabledConfig': 'this.$route.query.id?true:false',
      'placeholder': '请输入',
      'clearable': true,
      'rules': [{
        'required': 'true',
        'message': '请输入系统编号'
      }]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '系统类型',
      'class': 'filter-item',
      'filterable': true,
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '请选择',
      'key': 'platform_type',
      'dataSourceCode': 'PlatformType',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择系统类型'
      }]
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '平台',
      'value': '',
      'subtype': 'text',
      'key': 'platform_name',
      'placeholder': '请输入',
      'clearable': true,
      'rules': [{
        'required': 'true',
        'message': '请输入平台'
      }]
    }

  ]

}

export default formdata

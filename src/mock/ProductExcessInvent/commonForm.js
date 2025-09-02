/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-10 11:28:03
 */
const formdata = {
  'DocModel': 'ProductExcessInvent',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '130px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true, // 是否全部禁用
  'formItemList': [{
      'type': 'select',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      remote: true,
      'label': '旺店通编码',
      'placeholder': '请输入',
      'class': 'filter-item',
      'key': 'wdt_goods_no',
      'keyName': 'goods_name',
      'dataSourceCode': 'ProductList',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择旺店通编码'
      }]
    },
    {
      'type': 'number',
      'span': '6',
      'class': 'filter-item',
      'label': '数量',
      'value': undefined,
      'subtype': 'text',
      'key': 'num',
      'precision': 0,
      'min': 1,
      'placeholder': '请输入',
      'clearable': true,
      'rules': [{
        'required': 'true',
        'message': '请输入数量'
      }]
    },
    {
      'type': 'date',
      'subtype': 'date',
      'label': '生效开始时间',
      'span': '6',
      'value': '',
      'placeholder': '请选择',
      'clearable': true,
      'class': 'filter-item',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'key': 'activity_time_from',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择生效开始时间'
      }]
    },
    {
      'type': 'date',
      'subtype': 'date',
      'label': '生效结束时间',
      'span': '6',
      'value': '',
      'placeholder': '请选择',
      'clearable': true,
      'class': 'filter-item',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'key': 'activity_time_to',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择生效结束时间'
      }]
    }

  ]

}

export default formdata

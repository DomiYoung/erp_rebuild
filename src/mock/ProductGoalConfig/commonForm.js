/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-04-14 09:47:41
 * @LastEditors: WangQi
 * @LastEditTime: 2023-06-28 14:48:11
 */
const formdata = {
  'DocModel': 'ProductGoalConfig',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [{
      'type': 'select',
      'span': '12',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      remote: true,
      'label': '店铺名称',
      'placeholder': '请选择',
      'class': 'filter-item',
      'key': 'shop_no',
      'keyName': 'shop_name',
      'dataSourceCode': 'GetShopListForRemote',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择店铺名称'
      }]
    },

    {
      'type': 'date',
      'subtype': 'month',
      'label': '日期',
      'span': '12',
      'value': '',
      'placeholder': '请选择',
      'clearable': true,
      'class': 'filter-item',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'key': 'date',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择日期'
      }]
    },
    {
      'type': 'number',
      'span': '12',
      'class': 'filter-item',
      'label': '平台货品ID',
      'value': undefined,
      'subtype': 'text',
      'key': 'api_goods_id',
      'placeholder': '请输入',
      'clearable': true,
      'rules': [{
        'required': 'true',
        'message': '请输入平台货品ID'
      }]
    },

    {
      'type': 'number',
      'span': '12',
      'class': 'filter-item',
      'label': '目标',
      'value': undefined,
      'subtype': 'text',
      'key': 'goal_value',
      'placeholder': '请输入',
      'clearable': true,
      'rules': [{
        'required': 'true',
        'message': '请输入目标'
      }]
    }

  ]
}

export default formdata

/*
 * @Author: etong
 * @Date: 2022-04-26 16:17:07
 * @LastEditTime: 2022-06-15 17:41:29
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\VendorCreditList\commonForm.js
 * Think first, Program later
 */
const formdata = {
  // 数据库表结构
  'DocModel': 'VendorCreditList',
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
      'label': '授信模式',
      'width': '180px',
      'value': '',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'credit_type',
      'placeholder': '请选择授信模式',
      'dataSourceCode': 'credit_type',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'valueLink': [ // 值联动
        {
          'value': '1',
          'op': '=', // = != > >= < <= null
          'linkList': [
            {
              'linkKey': 'formdata.credit_amount', // 关联的元素key
              'operationList': [
                {
                  'linkHidden': true
                }
                // {
                //   'linkDisable': true // linkDisable 为 true 表示设置为禁用。false 表示取消禁用
                // }
              ]
            }
          ]
        },
        {
          'value': '2',
          'op': '=', // = != > >= < <= null
          'linkList': [
            {
              'linkKey': 'formdata.credit_month', // 关联的元素key
              'operationList': [
                {
                  'linkHidden': true
                }
                // {
                //   'linkDisable': true // linkDisable 为 true 表示设置为禁用。false 表示取消禁用
                // }
              ]
            }
          ]
        },
        {
          'value': '2',
          'op': '=', // = != > >= < <= null
          'linkList': [
            {
              'linkKey': '', // 关联的元素key
              'operationList': [
                {
                  'linkHidden': true
                }
                // {
                //   'linkDisable': true // linkDisable 为 true 表示设置为禁用。false 表示取消禁用
                // }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '授信金额',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'isShow': true,
      'key': 'credit_amount',
      'placeholder': '请输入授信金额',
      'valueLink': [ // 值联动
        {
          'value': '1000',
          'op': '>', // = != > >= < <= null
          'linkList': [
            {
              'linkKey': 'formdata.audit', // 关联的元素key
              'operationList': [
                {
                  'linkRequired': true // linkRequired 为 true 表示设置为禁用。false 表示取消禁用
                },
                {
                  'linkValue': ''
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '授信时长',
      'class': 'filter-item',
      'value': '',
      'isShow': false,
      'subtype': 'text',
      'key': 'credit_month',
      'placeholder': '请输入授信时长',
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
      'label': '审核人',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'isShow': true,
      'key': 'audit',
      'clearable': true, // 只对单选下拉起效果
      'placeholder': '请选择',
      'dataSourceCode': 'credit_type',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项',
          'trigger': ['blur', 'change']
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '授信时长',
      'class': 'filter-item',
      'value': '',
      'isShow': true,
      'subtype': 'text',
      'key': 'credit_month1',
      'placeholder': '请输入授信时长',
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
      'label': '审核人',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'isShow': true,
      'key': 'audit1',
      'clearable': true, // 只对单选下拉起效果
      'placeholder': '请选择',
      'dataSourceCode': 'credit_type',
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

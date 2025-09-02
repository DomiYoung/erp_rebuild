/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2021-09-17 10:34:43
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\NcReportSkuExpirationDateTbl\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'NcReportSkuExpirationDateTbl',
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
      'class': 'filter-item',
      'label': '产品编码',
      'value': '',
      'subtype': 'text',
      'key': 'goods_no',
      'placeholder': '请输入',
      'clearable': true,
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
      'class': 'filter-item',
      'label': 'NC编码',
      'value': '',
      'subtype': 'text',
      'key': 'mater_code',
      'clearable': true,
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '产品名称',
      'value': '',
      'subtype': 'text',
      'key': 'goods_name',
      'clearable': true,
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '有效期限（月）',
      'value': '',
      'subtype': 'text',
      'key': 'expiration_date_month',
      'clearable': true,
      'placeholder': '请输入',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        },
        {
          'pattern': /^[0-9]+([.]{1}[0-9]+){0,1}$/,
          'message': '请输入正确的数字格式，如0 0.9'
        }
      ]
    }
  ]
}
export default formdata

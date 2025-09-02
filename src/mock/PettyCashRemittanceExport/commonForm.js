/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-08-26 16:01:00
 * @LastEditors: your name
 * @LastEditTime: 2023-01-09 10:44:19
 */
const formdata = {
  'DocModel': 'PettyCashRemittanceExport',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true,
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '打款方式',
      'value': '',
      'subtype': 'text',
      'key': 'remittance_mode_name',
      'disabled': true,
      'clearable': true
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '导出人',
      'value': '',
      'subtype': 'text',
      'key': 'create_user_name',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'date',
      'subtype': 'datetime',
      'span': '6',
      'class': 'filter-item',
      'label': '导出时间',
      'value': '',
      'key': 'create_time',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'date',
      'subtype': 'datetime',
      'span': '6',
      'class': 'filter-item',
      'label': '确认时间',
      'value': '',
      'key': 'confirm_paid_time',
      'disabled': true,
      'clearable': true
    }

  ]

}

export default formdata

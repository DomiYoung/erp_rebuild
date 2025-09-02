/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-12 17:31:36
 */
const formdata = {
  'DocModel': 'SampleOrderVoucherModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '130px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '24',
      'label': '核算账簿',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'pk_org_name'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '借方凭证科目编码',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'debit_pk_accasoa'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '借方凭证科目',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'debit_pk_accasoa_name'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '借方',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'debit_amount'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '贷方凭证科目编码',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'credit_pk_accasoa'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '贷方凭证科目',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'credit_pk_accasoa_name'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '贷方',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'credit_amount'
    }
  ]

}

export default formdata

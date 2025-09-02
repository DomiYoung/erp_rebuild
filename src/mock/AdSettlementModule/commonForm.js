/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-04-22 15:58:39
 * @LastEditors: WangQi
 * @LastEditTime: 2022-06-10 10:38:47
 */
const formdata = {
  'DocModel': 'AdSettlementModule',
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
      'label': '红人昵称',
      'value': '',
      'key': 'hr_name',
      'clearable': true,
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '账期',
      'value': '',
      'key': 'settlement_date',
      'clearable': true,
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '红人结算公司',
      'value': '',
      'key': 'hr_organ_name',
      'clearable': true,
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '结算金额',
      'value': '',
      'key': 'hr_service_amount',
      'clearable': true,
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '付款状态',
      'value': '',
      'key': 'hr_pay_status_name',
      'clearable': true,
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '付款金额',
      'value': '',
      'key': 'expended_amount',
      'clearable': true,
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '发票状态',
      'value': '',
      'key': 'hr_invoice_status_name',
      'clearable': true,
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '开票金额',
      'value': '',
      'key': 'hr_invoice_amount',
      'clearable': true,
      'disabled': true
    }
  ]
}

export default formdata

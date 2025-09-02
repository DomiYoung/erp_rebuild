/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-18 15:06:54
 */
const formdata = {
  'DocModel': 'SampleOrderVoucherDetailModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '110px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true,
  'formItemList': [
    {
      'type': 'input',
      'span': '5',
      'label': '财务入账科目',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'disabled': true,
      'key': 'sample_use_name'
    },
    {
      'type': 'input',
      'span': '5',
      'label': '出库主体',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'disabled': true,
      'key': 'pk_org_name'
    },
    {
      'type': 'input',
      'span': '5',
      'label': '部门',
      'value': '',
      'subtype': 'text',
      'disabled': true,
      'class': 'filter-item',
      'key': 'deptname'
    },
    {
      'type': 'input',
      'span': '5',
      'label': '店铺',
      'disabled': true,
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'vbdef4_name'
    },
    {
      'type': 'number',
      'span': '4',
      'label': '税额',
      'value': '',
      'class': 'filter-item inputNum',
      'controls': false,
      'min': 0,
      'precision': 2,
      'key': 'amount'
    }
  ]

}

export default formdata

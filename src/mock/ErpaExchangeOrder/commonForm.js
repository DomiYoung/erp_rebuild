/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-11 14:57:04
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-16 15:37:34
 */

const formdata = {
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '80px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true,
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': '换出货主',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'from_company_name'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '换入货主',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'to_company_name'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '主仓库',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'main_warehouse_name'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '被换仓库',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'slave_warehouse_name'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '操作类型',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'operation_type_name'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '换货方案',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'exchange_type_name'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '换货日期',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'class': 'filter-item',
      'key': 'exchange_date'
    }
  ]
}
export default formdata

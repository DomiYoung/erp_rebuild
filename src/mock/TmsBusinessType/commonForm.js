/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-01-06 15:53:14
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\IdsClientList\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'TmsBusinessType',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '编码',
      'value': '',
      'placeholder': '编码',
      'subtype': 'text',
      'key': 'tms_business_no',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'label': '业务类型',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'tms_business_type',
      'placeholder': '业务类型',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'rules': [
        { required: true, message: '业务类型不能为空', trigger: ['change', 'blur'] }
      ]
    },
    {
      'type': 'select',
      'span': '8',
      'label': '分类',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'tms_classification',
      'placeholder': '分类',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'tms_classification',
      'rules': [
        { required: true, message: '分类不能为空', trigger: ['change', 'blur'] }
      ]
    },
    {
      'type': 'select',
      'span': '8',
      'label': '流水类型',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'tms_bank_statements_type',
      'placeholder': '流水类型',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'tms_bank_statements_type',
      'rules': [
        { required: true, message: '流水类型不能为空', trigger: ['change', 'blur'] }
      ]
    },
    {
      'type': 'select',
      'span': '8',
      'label': '借方辅助核算项',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'tms_debit_calculate_items',
      'placeholder': '借方辅助核算项',
      'clearable': true,
      'filterable': true,
      'multiple': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'GetIncomeCaculateItems',
      'rules': [
        { required: true, message: '借方辅助核算项不能为空', trigger: ['blur'] }
      ]
    },
    {
      'type': 'select',
      'span': '8',
      'label': '贷方辅助核算项',
      'value': '',
      'subtype': 'text',
      'multiple': true,
      'class': 'filter-item',
      'key': 'tms_credit_calculate_items',
      'placeholder': '贷方辅助核算项',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'GetIncomeCaculateItems',
      'rules': [
        { required: true, message: '贷方辅助核算项不能为空', trigger: ['blur'] }
      ]
    },
    {
      'type': 'select',
      'span': '8',
      'label': '是否推送NC',
      'value': 1,
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'is_push_nc',
      'placeholder': '是否推送NC',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourceCode': 'commonBoolInt',
      'rules': [
        { required: true, message: '是否推送NC不能为空', trigger: ['change', 'blur'] }
      ]
    }
  ]
}
export default formdata

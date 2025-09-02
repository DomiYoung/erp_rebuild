/*
 * @Author: yangtao yangtao123
 * @Date: 2024-09-02 13:31:45
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-09-04 14:37:29
 * @FilePath: \0902jzpz\oak\src\mock\AccountingVoucher\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const searchData = {
  // 预计账列表
  'DocModel': 'AccountingVoucher',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '单据类型',
      'class': 'filter-item',
      'key': 'business_type_code',
      'dataSourceCode': 'GetVoucherBusinessList',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'sourcecode',
      'placeholder': '业务单据'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '记账状态',
      'class': 'filter-item',
      'key': 'accounting_status',
      'dataSourceCode': 'oak_voucher_status',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'month',
      'width': '150px',
      'span': '6',
      'label': '记账时间(月份)',
      'value': '',
      'value-format': 'yyyy-MM',
      'placeholder': '记账时间(月份)',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'createdate'
    }
  ]

}

export default searchData

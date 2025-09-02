/*
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-30 11:26:03
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-30 17:06:03
 * @FilePath: \oak\src\mock\CelebKolStorageModule\commonForm.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const formdata = {
  'DocModel': 'CelebKolStorageModule',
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
      'class': 'filter-item',
      'label': '入库单号',
      'value': '',
      'key': 'storage_no',
      'placeholder': '请填写'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '单据状态',
      'value': '',
      'key': 'status_name',
      'placeholder': '请填写'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '单据类型',
      'value': '',
      'key': 'storage_type_name',
      'placeholder': '请填写'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '业务类型',
      'value': '',
      'key': 'doc_type_name',
      'placeholder': '请填写'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'label': '入库日期',
      'value': '',
      'subtype': 'date',
      'key': 'storage_date',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '付款公司',
      'value': '',
      'key': 'pay_company_name',
      'placeholder': '请填写',
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '供应商',
      'value': '',
      'key': 'provider_company_name',
      'placeholder': '请填写'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '币种',
      'value': '',
      'key': 'currency_name',
      'placeholder': '请填写'
    },
    {
      'type': 'file',
      'span': '6',
      'class': 'filter-item',
      'label': '附件',
      'value': '',
      'maxFiles': 1,
      'key': 'annex_url'
    }
  ]
}

export default formdata

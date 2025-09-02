/*
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-30 11:26:03
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-30 17:06:03
 * @FilePath: \oak\src\mock\CelebKolStorageModule\commonForm.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const formdata = {
  'DocModel': 'CelebPromoteBrandPaycompanyModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '80px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true,
  'formItemList': [
    {
      'type': 'select',
      'span': '8',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'brand_code',
      'placeholder': '请选择',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'GetBrandListAndSort',
      'rules': [
        { required: true, message: '品牌不能为空', trigger: ['change', 'blur'] }
      ]
    },
    {
      'type': 'select',
      'span': '8',
      'label': '公司主体',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'biz_customer_id',
      'placeholder': '请选择',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'Pay_GetCompanyListByUser',
      'rules': [
        { required: true, message: '公司主体不能为空', trigger: ['change', 'blur'] }
      ]
    },
    {
      'type': 'input',
      'span': '8',
      'class': 'filter-item',
      'label': '排序',
      'value': '',
      'subtype': 'text',
      'key': 'sort',
      'placeholder': '请输入',
      'clearable': true,
      'rules': [
        { required: true, message: '排序', trigger: ['change', 'blur'] },
        { pattern: /^[1-9]\d*$/, message: '请输入正整数', trigger: 'blur' }
      ]
    },
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '备注',
      'value': '',
      'subtype': 'text',
      'key': 'remark',
      'placeholder': '请输入',
      'clearable': true
    }
  ]
}

export default formdata

/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2021-11-02 17:32:12
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\ImportManualOrder\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'BondedTaxBillReconApplyOrder',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'hidden',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '',
      'subtype': 'text',
      'disabled': true,
      'clearable': true, // 只对单选下拉起效果
      'key': 'status',
      'placeholder': ''
    }
  ]
}
export default formdata

/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2021-09-29 15:28:51
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconAdjustOrder\commonForm.js
 * Think first, Program later
 */
const formdata = {
  // 'DocModel': 'BondedTaxBillReconOrder',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': '源单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'source_doc_no',
      disabled: true,
      'placeholder': '源单号'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '对账单号',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'recon_no',
      'placeholder': '对账单号',
      disabled: true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '对账状态',
      'value': '',
      'disabled': true,
      'multiple': false,
      'placeholder': '请选择对账状态',
      'clearable': true, // 只对单选下拉起效果
      'key': 'status',
      'dataSourreId': '28',
      'dataSourceCode': 'BaseDataIntDocReconStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '调整状态',
      'value': '',
      'disabled': true,
      'multiple': false,
      'placeholder': '请选择调整状态',
      'clearable': true, // 只对单选下拉起效果
      'key': 'adj_status',
      'dataSourreId': '29',
      'dataSourceCode': 'BaseDataIntDocReconAdjStatus',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'label': '账单金额',
      'value': '',
      'subtype': 'text',
      'key': 'bill_amount',
      disabled: true,
      'placeholder': '账单金额'
    },
    {
      'type': 'input',
      'span': '6',
      'label': 'NC推送金额',
      'value': '',
      'subtype': 'text',
      'key': 'recon_amount',
      disabled: true,
      'placeholder': 'NC推送金额'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '调整金额',
      'value': '',
      'subtype': 'text',
      'key': 'adj_amount',
      disabled: true,
      'placeholder': '调整金额'
    }

  ]
}
export default formdata

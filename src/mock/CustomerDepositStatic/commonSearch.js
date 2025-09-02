/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'CustomerDepositStatic',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'month',
      'span': '6',
      'label': '账期',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '账期',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'settlement_time'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '对象',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择对象',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourreId': '25',
      'dataSourceCode': 'bonded_taxBill_shop_no',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'app_status',
      'dataSourreId': '25',
      'dataSourceCode': 'bonded_taxBill_app_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '对账状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择对账状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'recon_status',
      'dataSourreId': '25',
      'dataSourceCode': 'bonded_taxBill_recon_status',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: false
  }
}

export default searchData

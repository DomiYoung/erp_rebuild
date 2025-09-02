/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-01 14:48:44
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\testlistcode\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  // 'DocModel': 'BondedTaxBillReconOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'label': '源单号',
      'value': '',
      'subtype': 'text',
      'key': 'source_doc_no',
      'class': 'filter-item',
      'placeholder': '源单号',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '对账单号',
      'value': '',
      'subtype': 'text',
      'key': 'recon_no',
      'class': 'filter-item',
      'placeholder': '对账单号',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '对账状态',
      'value': '',
      'disabled': false,
      'multiple': true,
      'collapse-tags': true,
      'placeholder': '请选择对账状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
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
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择调整状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'adj_status',
      'dataSourreId': '29',
      'dataSourceCode': 'BaseDataIntDocReconAdjStatus',
      sort: 0
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      code: 'test' // 用来获取queryName
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

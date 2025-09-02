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
  'DocModel': 'InnerTradePurchaseSettlement',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'head_code',
      'placeholder': '公司主体',
      'dataSourceCode': 'GetLogisticsCompanyList'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '发票时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'open_time_begin',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '发票时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'open_time_end',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'settlement_no',
      'placeholder': '结算单号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'invoice_code',
      'placeholder': '发票号码'
    },
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '业务类型',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'business_type',
      'dataSourreId': '25',
      'dataSourceCode': 'its_business_type ',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '推送NC状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'nc_push_status',
      'dataSourreId': '25',
      'dataSourceCode': 'its_nc_push_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '付款状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'payment_status',
      'dataSourreId': '25',
      'dataSourceCode': 'its_payment_status',
      sort: 0
    }
  ],
  searchList: {},
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetInnerTradePurchaseSettlementList'
    }
  }
}

export default searchData

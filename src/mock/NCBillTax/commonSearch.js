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
  'DocModel': 'NCBillTax',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '主体',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      remote: true,
      'key': 'orgcode',
      'placeholder': '主体',
      'dataSourceCode': 'GetNCCust'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '150px',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '53',
      'dataSourceCode': 'shop_tbl_bill'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '币种',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '币种',
      'class': 'filter-item',
      'key': 'currency',
      'dataSourceCode': 'currency'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'trade_no',
      'placeholder': '订单号'
    },

    {
      'type': 'select',
      'span': '4',
      'width': '100px',
      'value': '',
      'disabled': false,
      'placeholder': '确收状态',
      'clearable': true,
      'class': 'filter-item',
      'key': 'status',
      'dataSourceCode': 'tax_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'width': '100px',
      'value': '',
      'disabled': false,
      'placeholder': '推送NC',
      'clearable': true,
      'class': 'filter-item',
      'key': 'nc_status',
      'dataSourceCode': 'nc_tax_status',
      sort: 0
    }, {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'sourcecode',
      'placeholder': 'NC单据号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'orderId',
      'placeholder': '原始单号'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'label': '账单日期起',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '账单日期起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'start_date',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'label': '账单日期止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '账单日期止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_date',
      sort: 0
    }

  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetBillTaxPageList'
    }
  }
}

export default searchData

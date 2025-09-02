const searchData = {
  // 税盘上传
  'DocModel': 'NcSourceeInvoiceBill',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'month',
      'width': '120px',
      'span': '6',
      'label': '台账月份',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth() + 1),
      'value-format': 'yyyy-MM',
      'placeholder': '台账月份',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'bill_date',
      sort: 0
    },

    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '纳税人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'taxpayer',
      'placeholder': '纳税人',
      'dataSourreId': '163',
      'dataSourceCode': 'GetNCTaxpayer'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'buyer',
      'clearable': true,
      'placeholder': '购买方'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'invoice_number',
      'clearable': true,
      'placeholder': '发票号码'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'invoice_code',
      'clearable': true,
      'placeholder': '发票代码'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '文件类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'file_type',
      'placeholder': '文件类型',
      'dataSourreId': '165',
      'dataSourceCode': 'source_invoice_file_type'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '发票类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'invoice_type',
      'placeholder': '发票类型',
      'dataSourreId': '165',
      'dataSourceCode': 'source_invoice_invoice_type'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '红蓝票',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'is_blue',
      'placeholder': '红蓝票',
      'dataSourreId': '165',
      'dataSourceCode': 'source_invoice_is_blue'
    },
    {
      'type': 'date',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'start_time',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'clearable': true,
      'placeholder': '开票开始'
    },
    {
      'type': 'date',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'key': 'end_time',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'clearable': true,
      'placeholder': '开票结束'
    }
  ],
  searchButton: {
    isShowExport: false,
    exportOptions: {
      label: '导出',
      queryName: ''
    }
  }

}

export default searchData

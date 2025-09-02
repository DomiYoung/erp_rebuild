const searchData = {
  // 自贸达出库单
  'DocModel': 'ZmdStockoutOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '仓库',
      'width': '160px',
      'value': 'CKZMD',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'order_no_fixed',
      'placeholder': '仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'zlz_stockout_warehouse_no'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '53',
      'dataSourceCode': 'wdt_stockout_status'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '出库开始时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '出库开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'consign_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '出库结束时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '出库结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'consign_time_end',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '出库单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'order_no',
      'placeholder': '出库单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '原始单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'src_order_no',
      'placeholder': '原始单号'
    },
    // {
    //   'type': 'hidden',
    //   'span': '6',
    //   'class': 'filter-item',
    //   'label': '',
    //   'value': 'CKZMD',
    //   'subtype': 'text',
    //   'disabled': true,
    //   'clearable': true, // 只对单选下拉起效果
    //   'key': 'order_no_fixed',
    //   'placeholder': ''
    // },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '出库类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'order_type',
      'placeholder': '出库类型',
      'dataSourreId': '53',
      'dataSourceCode': 'wdt_stockout_type'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建'
      // url: '/commonForm/brandAuthTem/BrandAuthTemplate' // 将要前往的路径

    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

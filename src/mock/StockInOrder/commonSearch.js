const searchData = {
  // 自贸达入库单
  'DocModel': 'StockInOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '仓库',
      'width': '160px',
      'value': 'RKZMD',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'order_no_fixed',
      'placeholder': '仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'zlz_stockin_warehouse_no'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '入库状态',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '入库状态',
      'dataSourreId': '52',
      'dataSourceCode': 'refund_stockin_status4'
    },

    {
      'type': 'date',
      'subtype': 'date',
      'span': '5',
      'label': '制单时间起',
      'width': '160px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '制单时间起',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'stockin_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'width': '160px',
      'span': '5',
      'label': '制单时间止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '制单时间止',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'stockin_time_end',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '5',
      'label': '入库创建时间起',
      'width': '160px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '入库创建时间起',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'created_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'width': '160px',
      'span': '5',
      'label': '入库创建时间止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '入库创建时间止',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'created_time_end',
      sort: 0
    },
    {
      'type': 'select',
      'span': '5',
      'class': 'filter-item',
      'width': '160px',
      'label': '源单据类别',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'order_type',
      'placeholder': '源单据类别',
      'dataSourreId': '53',
      'dataSourceCode': 'zmd_stockin_type2'
    },
    {
      'type': 'input',
      'span': '5',
      'class': 'filter-item',
      'label': '中台入库单号',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'order_no',
      'placeholder': '中台入库单号'
    },
    {
      'type': 'input',
      'span': '5',
      'class': 'filter-item',
      'label': '原始关联单号',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'src_order_no',
      'placeholder': '原始关联单号'
    }

    // {
    //   'type': 'hidden',
    //   'span': '6',
    //   'class': 'filter-item',
    //   'label': '',
    //   'value': 'RKZMD',
    //   'subtype': 'text',
    //   'disabled': true,
    //   'clearable': true, // 只对单选下拉起效果
    //   'key': 'order_no_fixed',
    //   'placeholder': ''
    // }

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

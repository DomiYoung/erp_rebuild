const searchData = {
  // 预入库重复处理
  'DocModel': 'PreStockinRepeatManagement',
  'isShowMore': false,
  'searchHeaderList': [

    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '入库时间开始',
      'width': '140px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '入库时间开始',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'stockin_time_begin',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '入库时间结束',
      'width': '140px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '入库时间结束',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'stockin_time_end',
      sort: 0
    },

    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'pre_stockin_repeat_warehouses'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '130px',
      'class': 'filter-item',
      'label': '入库单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'order_no',
      'placeholder': '入库单号'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'label': '物流单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'logistics_no',
      'placeholder': '物流单号'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'label': '委外单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'outsource_no',
      'placeholder': '委外单号'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '140px',
      'label': '出库单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'stockout_no',
      'placeholder': '出库单号'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'width': '140px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '53',
      'dataSourceCode': 'wms_stockout_status'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '140px',
      'label': '商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'wdt_spec_no',
      'placeholder': '商品编码'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '140px',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'goods_name',
      'placeholder': '商品名称'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建'
      // url: '/commonForm/brandAuthTem/BrandAuthTemplate' // 将要前往的路径

    },
    isShowExport: true,
    exportOptions: {
      'queryName': '',
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

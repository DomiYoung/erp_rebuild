// 出库单
const searchData = {
  'DocModel': 'ShareInventoryStockOut',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '开始时间',
      'value': '',
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_time_begin',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '结束时间',
      'value': '',
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_time_end',
      sort: 0
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'order_type',
      'placeholder': '类型',
      'dataSourreId': '32',
      'dataSourceCode': 'xn_stock_out_type_list'
    },
    {
      'type': 'select',
      'width': '100px',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '41',
      'dataSourceCode': 'xn_stock_out_status_list'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '仓库',
      'dataSourreId': '41',
      'dataSourceCode': 'warehourseList'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '源单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'src_order_no',
      'placeholder': '源单号'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '出库单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'order_no',
      'placeholder': '出库单号'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'goods_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建',
      url: '' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

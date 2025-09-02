const searchData = {
  // 预入库单登记核销管理
  'DocModel': 'PreStockinRegisterWriteoffManagement',
  'isShowMore': false,
  'searchHeaderList': [

    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '开始时间',
      'width': '140px',
      'value': new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'BeginTime',
      sort: 0
    },
    {
      'type': 'date',
      // 'subtype': 'month',
      'span': '6',
      'width': '130px',
      'label': '结束时间',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth() + 1) + '-' + new Date().getDate(),
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'EndTime',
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
      'key': 'WarehouseNo',
      'placeholder': '仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWarehouseList'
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
      'key': 'OrderNo',
      'placeholder': '入库单号'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '130px',
      'class': 'filter-item',
      'label': '预入库单退换单',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'SrcOrderNo',
      'placeholder': '预入库单退换单'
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
      'key': 'WdtSpecNo',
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
      'key': 'GoodsName',
      'placeholder': '商品名称'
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
      'queryName': '',
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

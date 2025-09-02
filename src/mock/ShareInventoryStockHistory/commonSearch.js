// 库存流水
const searchData = {
  'DocModel': 'ShareInventoryStockHistory',
  'isShowMore': true,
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
      'key': 'business_time_begin',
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
      'key': 'business_time_end',
      sort: 0
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'company_code',
      'placeholder': '公司主体',
      'dataSourreId': '32',
      'dataSourceCode': 'XNCompanyList'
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
      'key': 'business_type',
      'placeholder': '类型',
      'dataSourreId': '41',
      'dataSourceCode': 'xn_stock_change_history_business_type'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '操作类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'src_order_type',
      'placeholder': '操作类型',
      'dataSourreId': '41',
      'dataSourceCode': 'xn_stock_change_history_order_type'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '业务单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'business_no',
      'placeholder': '业务单号'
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
    'labelWidth': '100px',
    inline: false,
    'formItemList': [
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '仓库',
        'width': '100%',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'warehouse_no',
        'placeholder': '仓库',
        'dataSourceCode': 'warehourseList'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '品牌',
        'width': '100%', // todo
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'brand_code',
        'placeholder': '品牌',
        'dataSourceCode': 'GetBrandListForRemote',
        'remote': true
      }
    ]
  }
}

export default searchData

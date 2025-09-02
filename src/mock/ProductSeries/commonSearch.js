const searchData = {
  'DocModel': 'ProductSeries',
  'isShowMore': true,
  'searchHeaderList': [{
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      remote: true,
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'BrandCode',
      'placeholder': '商品品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetNormalBrandListForRemote'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '产品系列名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'SeriesName',
      'placeholder': '产品系列名称'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'Status',
      'placeholder': '状态',
      'dataSourceCode': 'product_spu_status'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'SKU编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'SkuNo',
      'placeholder': 'SKU编码'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建系列',
      url: '/product/productSeriesDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetProductSeries'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    'formItemList': [ // 折叠菜单中的配置项
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': 'SKU名称',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'SkuName',
        'placeholder': 'SKU名称'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '数据来源',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'DataSource',
        'placeholder': '数据来源',
        'dataSourceCode': 'DataSource'
      },

      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '创建人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'CreatorName',
        'placeholder': '创建人'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '品牌属性',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'BrandProperty',
        'placeholder': '品牌属性',
        'dataSourceCode': 'general_sales_generation_products'
      }
    ]
  }

}

export default searchData

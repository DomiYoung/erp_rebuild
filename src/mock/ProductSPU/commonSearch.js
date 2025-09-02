const searchData = {
  // SPU
  'DocModel': 'ProductSPU',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'spu_no',
      'placeholder': '编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'spu_name',
      'placeholder': '名称'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '类型',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'spu_class',
      'placeholder': '类型',
      'dataSourceCode': 'SpuClass'
    },
    {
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
      'key': 'brand_code',
      'placeholder': '货品品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetNormalBrandListForRemote'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '货品类型',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'spu_type',
      'placeholder': '货品类型',
      'dataSourceCode': 'sku_goods_type'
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
      'key': 'status',
      'placeholder': '状态',
      'dataSourceCode': 'product_spu_status'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建SPU',
      url: '/product/spuDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetProductSPU'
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
        'label': 'SPU简称',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'spu_short_name',
        'placeholder': 'SPU简称'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': 'sku编码',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'sku_no',
        'placeholder': 'sku编码'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '业务一级分类',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'level_1_id',
        'placeholder': '业务一级分类',
        'dataSourceCode': 'BusinessFirstClass'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '业务二级分类',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'level_2_id',
        'placeholder': '业务二级分类',
        'dataSourceCode': 'GetSecond'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '业务三级分类',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'level_3_id',
        'placeholder': '业务三级分类',
        'dataSourceCode': 'BusinessThirdClass'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '财务一级分类',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'financial_level_1_id',
        'placeholder': '财务一级分类',
        'dataSourceCode': 'GetFinance'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '财务二级分类',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'financial_level_2_id',
        'placeholder': '财务二级分类',
        'dataSourceCode': 'GetFinanceSecond'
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
        'key': 'brand_property',
        'placeholder': '品牌属性',
        'dataSourceCode': 'general_sales_generation_products'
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
        'key': 'data_source',
        'placeholder': '数据来源',
        'dataSourceCode': 'DataSource'
      }

    ]
  }

}

export default searchData

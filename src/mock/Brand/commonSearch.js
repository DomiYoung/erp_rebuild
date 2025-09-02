const searchData = {
  'DocModel': 'Brand',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'SPU编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'brand_name',
      'placeholder': '品牌名称、品牌简称'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'nc_brand_no',
      'placeholder': 'NC编码'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'is_internal',
      'placeholder': '是否内部品牌',
      'dataSourceCode': 'is_internal_brand'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'is_private',
      'placeholder': '是否自有品牌',
      'dataSourceCode': 'is_private_brand'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_type',
      'placeholder': '品牌分类',
      'dataSourceCode': 'brand_type'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '品牌状态',
      'dataSourceCode': 'status_brand'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新增',
      url: '/product/brandDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetBrand'
    }
  }

}

export default searchData

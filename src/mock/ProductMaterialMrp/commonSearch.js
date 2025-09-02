const searchData = {
  // SPU
  'DocModel': 'ProductMaterialMrp',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '物料编码',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_spec_no',
      'placeholder': '物料编码'
    },
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '物料名称',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '物料名称'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物料品牌',
      remote: true,
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '物料品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetNormalBrandListForRemote'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物料状态',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '物料状态',
      'dataSourceCode': 'product_spu_status'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/product/materialDetail?type=1&businessType=4' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetProductMaterialMrp'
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
        'label': '创建人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'create_user_name',
        'placeholder': '创建人'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '更新人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'update_user_name',
        'placeholder': '更新人'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_end',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '更新时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '更新时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_end',
        sort: 0
      }
    ]
  }

}

export default searchData

const searchData = {
  // SKU
  'DocModel': 'SkuStandardQuotation',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'width': '100px',
      'class': 'filter-item',
      'label': '',
      'value': new Date().getFullYear().toString(),
      'subtype': 'year',
      'clearable': true,
      'format': 'yyyy',
      'value-format': 'yyyy',
      'key': 'product_year',
      'placeholder': '年份'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '月份',
      'width': '80px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'product_month',
      'placeholder': '月份',
      'dataSourceCode': 'wl_product_cost_month'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '货品品牌',
      remote: true,
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '货品品牌',
      'dataSourceCode': 'GetNormalBrandListForRemote'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '物料编码',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_goods_no',
      'placeholder': '物料编码'
    },
    {
      'type': 'input',
      'span': '6',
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
      'label': '',
      'width': '120px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'sku_goods_type',
      'placeholder': '物料类型',
      'dataSourceCode': 'sku_goods_type'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '120px',
      'value': '1',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'product_cost_type',
      'placeholder': '成本类型',
      'dataSourceCode': 'wl_product_cost_type'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '120px',
      'value': '0',
      'subtype': 'select',
      'filterable': true,
      'key': 'is_tax',
      'placeholder': '是否含税',
      'dataSourceCode': 'is_tax_cost'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetSKuStandardQuotation'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    'formItemList': [ // 折叠菜单中的配置项
      {
        'type': 'select',
        'label': '数据状态',
        'span': '12',
        'class': 'filter-item',
        'width': '100px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'goods_data_status',
        'placeholder': '数据状态',
        'dataSourceCode': 'wl_goods_data_status'
      },
      {
        'type': 'select',
        'class': 'filter-item',
        'label': '采购方式',
        'span': '12',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'purchase_way',
        'placeholder': '采购方式',
        'dataSourceCode': 'GoodsPurchaseWay'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '标准成本始',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'min_price',
        'placeholder': '标准成本始'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '标准成本止',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'max_price',
        'placeholder': '标准成本止'
      },

      {
        'type': 'date',
        'span': '12',
        'label': '更新时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '更新时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'min_update_time'
      },
      {
        'type': 'date',
        'span': '12',
        'value': '',
        'label': '更新时间止',
        'format': 'yyyy-MM-01',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '更新时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'max_update_time'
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
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '备注',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'alias',
        'placeholder': '备注'
      }
    ]
  }

}

export default searchData

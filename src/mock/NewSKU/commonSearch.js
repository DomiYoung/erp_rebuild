const searchData = {
  // SKU
  'DocModel': 'NewSKU',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_no',
      'placeholder': 'SKU货品编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '货品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '货品名称'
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
      'key': 'wdt_brand_id',
      'placeholder': '货品品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetNormalBrandListForRemote'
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
      'key': 'data_source',
      'placeholder': '数据来源',
      'dataSourceCode': 'DataSource'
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
      'key': 'sku_goods_type',
      'placeholder': '货品类别',
      'dataSourceCode': 'sku_goods_type'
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
      'key': 'goods_stage',
      'placeholder': '货品阶段',
      'dataSourceCode': 'goods_stage'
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
      'placeholder': '状态',
      'dataSourceCode': 'sku_status'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建SKU',
      url: '/product/skuAuthorityDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'NewGetProductSku'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '140px',
    'formItemList': [ // 折叠菜单中的配置项
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': 'spu编码',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'spu_no',
        'placeholder': 'spu编码'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '货品别名',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'alias',
        'placeholder': '货品别名'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '来源编号',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'source_no',
        'placeholder': '来源编号'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '参考编号',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'refer_no',
        'placeholder': '参考编号'
      },

      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': 'NC编码',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'nc_code',
        'placeholder': 'NC编码'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': 'NC物料名称',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'nc_goods_name',
        'placeholder': 'NC物料名称'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '主条码',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'barcode',
        'placeholder': '主条码'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '产品系列',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'series_name',
        'placeholder': '产品系列'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': 'ABC分类',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'abc_class',
        'placeholder': 'ABC分类',
        'dataSourceCode': 'abc_class'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '产品属性',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'product_attr',
        'placeholder': '产品属性',
        'dataSourceCode': 'ProductAttr'
      },

      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '采购方式',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'purchase_way',
        'placeholder': '采购方式',
        'dataSourceCode': 'GoodsPurchaseWay'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '采购组',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'brand_group_name',
        'placeholder': '采购组',
        'dataSourceCode': 'brand_group_name'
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
        'label': '是否批次管理',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_batch_manage',
        'placeholder': '是否批次管理',
        'dataSourceCode': 'is_batch_manage'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '是否保质期管理',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_validity_manage',
        'placeholder': '是否保质期管理',
        'dataSourceCode': 'is_validity_manage'
      },

      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '注册/备案凭证号',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'voucher_records',
        'placeholder': '注册/备案凭证号'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '生产许可证号',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'product_license_no',
        'placeholder': '生产许可证号'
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
        'label': '是否防伪追溯',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_trace_bind',
        'placeholder': '是否防伪追溯',
        'dataSourceCode': 'GoodsIsTraceBind'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '是否关联SPU',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_relation_spu',
        'placeholder': '是否关联SPU',
        'dataSourceCode': 'is_relation_spu'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '是否关联产品系列',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_relation_series',
        'placeholder': '是否关联产品系列',
        'dataSourceCode': 'is_relation_series'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '是否推送旺店通',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_push_wdt',
        'placeholder': '是否推送旺店通',
        'dataSourceCode': 'is_push_wdt'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '是否有防伪码',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_security_code',
        'placeholder': '是否有防伪码',
        'dataSourceCode': 'commonBool'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '是否待财审',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_financial_audit',
        'placeholder': '是否待财审',
        'dataSourceCode': 'is_financial_audit'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '是否在旺店通回收站',
        'width': '180px',
        'value': '2',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_wdt_recycle',
        'placeholder': '是否在旺店通回收站',
        'dataSourceCode': 'GoodsIsRecycle'
      },
      {
        'type': 'select',
        'span': '12',
        remote: true,
        'class': 'filter-item',
        'label': '生产商',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'producer_no',
        // 'keyName': 'producer_name',
        'placeholder': '生产商',
        'dataSourceCode': 'providerGetList'
      }
    ]
  }

}

export default searchData

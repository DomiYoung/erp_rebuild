/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2024-09-27 10:28:49
 */
const searchData = {
  // 采购供货价列表
  'DocModel': 'CgSupplyPrice',
  'isShowMore': true,
  'searchHeaderList': [{
      'type': 'date',
      'subtype': 'date',
      'width': '130px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '生效时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'activity_time_from',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'width': '130px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '生效时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'activity_time_to',
      sort: 0
    },
    {
      'type': 'select',
      'width': '100px',
      'value': '1',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '92',
      'dataSourceCode': 'CgSupplyPriceStatus',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'label': '供应商',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'provider_name',
      'placeholder': '供应商'
    },
    {
      'type': 'select',
      'span': '4',
      'label': '公司',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '公司',
      'class': 'filter-item',
      'key': 'org_code',
      'dataSourreId': '81',
      'dataSourceCode': 'paid_account',
      sort: 0
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'brand_name',
      'placeholder': '品牌'
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'label': '商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_spec_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    },
    {
      'type': 'select',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '报价方式',
      'class': 'filter-item',
      'key': 'price_terms',
      'dataSourceCode': 'supply_price_terms'
    },
    {
      'type': 'select',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '币种',
      'class': 'filter-item',
      'key': 'currency',
      'dataSourceCode': 'currency'
    },
    {
      'type': 'select',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '价格类型',
      'class': 'filter-item',
      'key': 'price_type',
      'dataSourceCode': 'supply_price_type'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'CgSupplyPriceExport'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [{
        'type': 'select',
        'span': '12',
        'label': '临时价格',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '临时价格',
        'key': 'temporary_price',
        'dataSourceCode': 'commonBoolInt',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'label': '是否预估',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '是否预估',
        'key': 'is_estimate',
        'dataSourceCode': 'is_estimate',
        sort: 0
      }
    ]
  }

}

export default searchData

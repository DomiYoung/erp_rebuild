/*
 * @Descripttion: 样品下单税费凭证
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-09-05 15:48:38
 */
const currentMonth = new Date().getMonth()
const currentYear = new Date().getFullYear()

const searchData = {
  'DocModel': 'SampleOrderVoucherDetailModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'subtype': 'month',
      'class': 'filter-item',
      'width': '180px',
      'value': currentMonth === 0 ? (currentYear - 1) : currentYear + '-' + (currentMonth < 10 ? (currentMonth === 0 ? 12 : '0' + currentMonth) : currentMonth),
      'key': 'prepareddate',
      'value-format': 'yyyy-MM',
      'clearable': true,
      'placeholder': '制单时间'
    },
    {
      'type': 'input',
      'value': '',
      'subtype': 'text',
      'key': 'trade_no',
      'class': 'filter-item',
      'placeholder': '订单号',
      'clearable': true
    },
    {
      'type': 'input',
      'value': '',
      'subtype': 'text',
      'key': 'goods_no',
      'class': 'filter-item',
      'placeholder': '商品编码',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'finance_account_no',
      'placeholder': '财务入账科目',
      'dataSourceCode': 'GoodsSampleFinancialEntryAccountForTax'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'org_code',
      'placeholder': '出库主体',
      'dataSourceCode': 'nc_org'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'use_id',
      'placeholder': '用途',
      'dataSourceCode': 'GetGoodsSampleUseConfigList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': 2,
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'source_type',
      'placeholder': '税费类型',
      'dataSourceCode': 'sample_order_type'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'select',
        'label': '产品类型',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'product_type',
        'placeholder': '产品类型',
        'dataSourceCode': 'GoodsSampleProductType'
      },
      {
        'type': 'select',
        'span': '12',
        'label': '产品来源',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'product_source',
        'placeholder': '产品来源',
        'dataSourceCode': 'GoodsSampleProductSource'
      },
      {
        'type': 'select',
        'span': '12',
        'label': '部门',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'dept_code',
        'placeholder': '部门',
        'dataSourceCode': 'GetNCDeptNameByNCDeptCodeFromEnter'
      },
      {
        'type': 'select',
        'span': '12',
        'label': '店铺',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'remote': true,
        'filterable': true,
        'key': 'shop_no',
        'keyName': 'shop_name',
        'placeholder': '店铺',
        'options': [],
        'dataSourceCode': 'GetNCShopNameByNCShopNo'
      },
      {
        'type': 'select',
        'span': '12',
        'label': '明细状态',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'status',
        'placeholder': '明细状态',
        'dataSourceCode': 'GoodsSampleDetailStatus'
      }

    ]
  }
}

export default searchData

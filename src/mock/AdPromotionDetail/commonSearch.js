/*
 * @Descripttion: A&P费用明细列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-24 11:14:55
 */
const searchData = {
  'isShowMore': true,
  'searchHeaderList': [{
    'type': 'date',
    'subtype': 'month',
    'width': '150px',
    'span': '12',
    'value': '',
    'format': 'yyyy-MM',
    'value-format': 'yyyy-MM',
    'placeholder': '费用核算期间起',
    'clearable': true,
    'class': 'filter-item',
    'key': 'cost_accounting_begain_time',
    sort: 0
  },
  {
    'type': 'date',
    'subtype': 'month',
    'width': '150px',
    'value': '',
    'format': 'yyyy-MM',
    'value-format': 'yyyy-MM',
    'placeholder': '费用核算期间止',
    'clearable': true,
    'class': 'filter-item',
    'key': 'cost_accounting_end_time',
    sort: 0
  },
  {
    'type': 'select',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'multiple': false,
    'clearable': true,
    'placeholder': '管报一级科目',
    'key': 'first_label',
    'dataSourceCode': 'celeb_ad_first_label',
    sort: 0
  },
  {
    'type': 'select',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'multiple': false,
    'clearable': true,
    'placeholder': '管报二级科目',
    'key': 'second_label',
    'dataSourceCode': 'celeb_ad_second_label',
    sort: 0
  },
  {
    'type': 'select',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'multiple': false,
    'clearable': true,
    'placeholder': '管报渠道标签',
    'key': 'channel_label',
    'dataSourceCode': 'celeb_ad_channel_label',
    sort: 0
  },
  {
    'type': 'select',
    'span': '4',
    'value': '',
    'subtype': 'text',
    'disabled': false,
    'multiple': false,
    'clearable': true,
    'filterable': true,
    remote: true,
    'placeholder': '管报品牌标签',
    'class': 'filter-item',
    'key': 'brand_label',
    'dataSourceCode': 'GetNcBrandList',
    sort: 0
  },
  {
    'type': 'select',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'multiple': false,
    'clearable': true,
    'placeholder': '预算费用类型',
    'key': 'budget_label',
    'dataSourceCode': 'celeb_ad_budget_label',
    sort: 0
  }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      queryName: 'AdPromotionDetailList'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [{
      'type': 'input',
      'span': '12',
      'label': '订单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'order_no',
      'placeholder': '订单号'
    },
    {
      'type': 'select',
      'label': '业务类型',
      'span': '12',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '业务类型',
      'key': 'business_type',
      'dataSourceCode': 'celeb_ad_business_type',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'label': '红人昵称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'nick_name',
      'placeholder': '红人昵称'
    },
    {
      'type': 'input',
      'span': '12',
      'label': '业务内容',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'celeb_work',
      'placeholder': '业务内容'
    },
    {
      'type': 'select',
      'label': '广告类型',
      'span': '12',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '广告类型',
      'key': 'promote_type',
      'dataSourceCode': 'celeb_ad_promote_type',
      sort: 0
    },
    {
      'type': 'select',
      'label': '投放平台',
      'span': '12',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '投放平台',
      'key': 'cele_plateform_code',
      'dataSourceCode': 'celeb_ad_plateform_code',
      sort: 0
    },
    {
      'type': 'select',
      'label': '品牌属性',
      'span': '12',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '品牌属性',
      'key': 'brand_attribute',
      'dataSourceCode': 'celeb_ad_brand_attribute',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'label': '投放品牌',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'release_brand',
      'placeholder': '投放品牌'
    },
    {
      'type': 'input',
      'span': '12',
      'label': '商品编码',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'span': '12',
      'label': '商品名称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    },
    {
      'type': 'select',
      'label': '店铺平台',
      'span': '12',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '店铺平台',
      'key': 'shop_platform',
      'dataSourceCode': 'celeb_ad_shop_plateform',
      sort: 0
    },
    {
      'type': 'select',
      'label': '店铺名称',
      'span': '12',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '店铺名称',
      'key': 'nc_shop_no',
      'dataSourceCode': 'GetDistinctNCShopName',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'label': '服务商',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'service_provider',
      'placeholder': '服务商'
    }
    ]
  }
}

export default searchData

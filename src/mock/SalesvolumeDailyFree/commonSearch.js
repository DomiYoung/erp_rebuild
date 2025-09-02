/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-03-14 16:12:12
 */
// 获取当前日期
const newDate = new Date()
const currentYear = newDate.getFullYear()
const currentMonth = newDate.getMonth()
// 获取当月第一天
const firstDay = new Date(currentYear, currentMonth, 1)

// 获取当月最后一天
const lastDay = new Date(currentYear, currentMonth + 1, 0)

import {
  parseTime
} from '@/utils/index'

const searchData = {
  'DocModel': 'SalesvolumeDailyFree',
  'isShowMore': false,
  'searchHeaderList': [{
    'type': 'date',
    'subtype': 'date',
    'width': '130px',
    'value': parseTime(firstDay),
    'format': 'yyyy-MM-dd',
    'value-format': 'yyyy-MM-dd 00:00:00',
    'placeholder': '日期开始',
    'clearable': true,
    'class': 'filter-item',
    'key': 'date_from',
    sort: 0
  },
  {
    'type': 'date',
    'subtype': 'date',
    'width': '130px',
    'value': parseTime(lastDay, '{y}-{m}-{d} 23:59:59'),
    'format': 'yyyy-MM-dd',
    'value-format': 'yyyy-MM-dd 23:59:59',
    'placeholder': '日期截止',
    'clearable': true,
    'class': 'filter-item',
    'key': 'date_to',
    sort: 0
  },
  {
    'type': 'select',
    'span': '6',
    'label': '店铺',
    'value': '',
    'width': '150px',
    'subtype': 'text',
    'clearable': true,
    'filterable': true,
    'placeholder': '店铺',
    'class': 'filter-item',
    'key': 'shop_no',
    'dataSourceCode': 'GetShopByUser',
    'sort': 0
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
    'placeholder': '品牌标签',
    'class': 'filter-item',
    'key': 'brand_tag',
    'dataSourceCode': 'ap_brand_marketing_board',
    sort: 0
  },
  {
    'type': 'input',
    'width': '100px',
    'class': 'filter-item',
    'label': '货品编码',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'goods_no',
    'placeholder': '货品编码'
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
    'placeholder': '业务类型',
    'class': 'filter-item',
    'key': 'business_type',
    'dataSourceCode': 'ShopBusinessType',
    sort: 0
  },
  {
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'label': '品牌',
    'width': '100px',
    'value': '',
    'subtype': 'text',
    remote: true,
    'clearable': true,
    'filterable': true,
    'key': 'brand_code',
    'placeholder': '品牌',
    'dataSourceCode': 'GetBrandListForRemote'
  },
  {
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'label': '',
    'width': '100px',
    'value': '',
    'subtype': 'select',
    'clearable': true,
    'filterable': true,
    'key': 'property_value',
    'placeholder': '三级分类',
    'dataSourceCode': 'GetPropertyList'
  },
  {
    'type': 'select',
    'class': 'filter-item',
    'width': '100px',
    'value': '',
    'subtype': 'text',
    remote: true,
    'clearable': true,
    'filterable': true,
    'key': 'series_no',
    'placeholder': '产品线',
    'dataSourceCode': 'series_name'
  },
  {
    'type': 'input',
    'width': '150px',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'spu_name',
    'placeholder': 'SPU'
  },
  {
    'type': 'select',
    'class': 'filter-item',
    'label': '',
    'width': '100px',
    'value': '',
    'subtype': 'select',
    'clearable': true,
    'filterable': true,
    'key': 'source_type',
    'placeholder': '数据来源',
    'dataSourceCode': 'source_type'
  },
  {
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'label': '',
    'width': '100px',
    'value': '',
    'subtype': 'select',
    'clearable': true,
    'filterable': true,
    'key': 'main_product_flag',
    'placeholder': '主赠品',
    'dataSourceCode': 'main_product_flag'
  },
  {
    'type': 'input',
    'width': '150px',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'live_channel',
    'placeholder': '渠道细分'
  }

  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      queryName: 'GetSalesvolumeDailyFreeList'
    }
  },
  searchList: {}

}

export default searchData

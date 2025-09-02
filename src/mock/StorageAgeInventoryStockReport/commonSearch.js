/*
 * @Descripttion: // 库存看板-效期类产品
 * @Author: etong
 * @Date: 2022-08-03 13:43:44
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-30 10:53:46
 */

const searchData = {
  'DocModel': 'StorageAgeInventoryStockReport',
  'searchHeaderList': [{
      'type': 'date',
      'width': '150px',
      'class': 'filter-item',
      'label': '月份',
      'value': '',
      'subtype': 'month',
      'key': 'statistic_date',
      'clearable': true,
      'placeholder': '请选择月份',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'goods_range',
      'placeholder': '产品范围',
      'dataSourceCode': 'inventory_stock_report_goods'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌名',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true,
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌名',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListForRemote'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'orderby',
      'placeholder': '排序方式',
      'dataSourceCode': 'inventory_stock_report_orderby'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '280px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'one_month_turnover_rate_start',
      'placeholder': '0-12月库龄产品周转率（月）近30天-下限'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '280px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'one_month_turnover_rate_end',
      'placeholder': '0-12月库龄产品周转率（月）近30天-上限'
    }

  ],
  searchButton: {

  }
}

export default searchData

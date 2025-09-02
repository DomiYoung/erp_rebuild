/*
 * @Descripttion: 样品下单税费凭证
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-10 10:21:20
 */
const searchData = {
  'DocModel': 'GoodsSampleProjectConfigModule',
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'select',
      'class': 'filter-item',
      'width': '180px',
      'remote': true,
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'wdt_goods_no',
      'placeholder': '请输入SKU',
      'dataSourceCode': 'ProductList'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'width': '180px',
      'span': '6',
      'value': '',
      'placeholder': '请选择生效开始时间',
      'clearable': true,
      'class': 'filter-item',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'key': 'activity_time_from',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'width': '180px',
      'span': '6',
      'value': '',
      'placeholder': '请选择生效结束时间',
      'clearable': true,
      'class': 'filter-item',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'key': 'activity_time_to'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      url: '/erp/commonForm/stockcontrol/ProductExcessInvent?type=1'
    },
    isShowExport: true,
    exportOptions: {
      queryName: 'GetProductExcessInventList'
    }
  },
  searchList: {}

}

export default searchData

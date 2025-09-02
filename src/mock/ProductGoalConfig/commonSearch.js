/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-06-26 15:28:41
 */
const searchData = {
  'DocModel': 'ProductGoalConfig',
  'isShowMore': false,
  'searchHeaderList': [{
    'type': 'select',
    'span': '4',
    'value': '',
    'subtype': 'text',
    'disabled': false,
    'multiple': false,
    'clearable': true,
    'filterable': true,
    remote: true,
    'placeholder': '店铺',
    'class': 'filter-item',
    'key': 'shop_no',
    'keyName': 'shop_name',
    'dataSourceCode': 'GetShopListForRemote',
    sort: 0
  },
  {
    'type': 'date',
    'subtype': 'month',
    'value': '',
    'format': 'yyyy-MM',
    'value-format': 'yyyy-MM',
    'placeholder': '日期',
    'clearable': true,
    'class': 'filter-item',
    'key': 'date',
    sort: 0
  },
  {
    'type': 'input',
    'span': '6',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'api_goods_id',
    'placeholder': '平台货品id'
  },
  {
    'type': 'input',
    'span': '6',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'goal',
    'placeholder': '目标'
  }

  ],
  searchButton: {
    createOptions: {
      url: '/erp/commonForm/cstore/ProductGoalConfig'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetProductGoalConfig'
    }
  }
}

export default searchData

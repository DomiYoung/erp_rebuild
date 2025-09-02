/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-06-29 14:51:17
 */
const searchData = {
  'DocModel': 'ProductPersonConfig',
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
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'filterable': true,
    'key': 'first_category',
    'placeholder': '一级类目',
    'dataSourceCode': 'GetBusinessProperty_first'
  },
  {
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'value': '',
    'subtype': 'select',
    'clearable': true,
    'filterable': true,
    'key': 'second_category',
    'placeholder': '二级类目',
    'dataSourceCode': 'GetBusinessProperty_second'
  },
  {
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'value': '',
    'subtype': 'select',
    'clearable': true,
    'filterable': true,
    'key': 'third_category',
    'placeholder': '三级类目',
    'dataSourceCode': 'GetBusinessProperty_third'
  },
  {
    'type': 'input',
    'span': '6',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'responsible_user',
    'placeholder': '负责人'
  },
  {
    'type': 'input',
    'span': '6',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'responsible_super',
    'placeholder': '负责主管'
  }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetProductPersonConfig'
    }
  }

}

export default searchData

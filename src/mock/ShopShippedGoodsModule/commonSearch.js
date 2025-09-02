/*
 * @Descripttion: 推广发布列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-06-27 15:00:37
 */
// 获取当前年月
const date = new Date()
const year = date.getFullYear()
const month = date.getMonth() + 1
const monthStr = month < 10 ? '0' + month : month
const currentDate = year + '-' + monthStr
const searchData = {
  'DocModel': 'ShopShippedGoodsModule',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [{
    'type': 'select',
    'span': '6',
    'label': '店铺',
    'value': '',
    'width': '200px',
    'subtype': 'text',
    'clearable': true, // 只对单选下拉起效果
    'filterable': true,
    'placeholder': '店铺',
    'class': 'filter-item',
    'key': 'nc_shop_no',
    'dataSourceCode': 'tms_shop_tbl',
    'sort': 0
  },
  {
    'type': 'date',
    'span': '6',
    'width': '200px',
    'subtype': 'month',
    'value': new Date().getFullYear() + '-' + ((new Date().getMonth() + 1) < 10 ? ('0' + (new Date().getMonth() + 1)) : (new Date().getMonth() + 1)),
    'format': 'yyyy-MM',
    'value-format': 'yyyy-MM',
    'placeholder': '期间',
    'clearable': false,
    'class': 'filter-item',
    'key': 'period'
  }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': ''
    }
  }

}

export default searchData

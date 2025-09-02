/*
 * @Descripttion: 推广发布列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-06-27 15:00:37
 */
const searchData = {
  'DocModel': 'OrderShippedGoodsModule',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [{
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'label': '主体公司',
    'width': '200px',
    'value': '001',
    'subtype': 'text',
    'clearable': false,
    'filterable': true,
    'key': 'orgcode',
    'placeholder': '请选择主体公司',
    'dataSourceCode': 'nc_org'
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
  },
  {
    'type': 'input',
    'span': '6',
    'width': '200px',
    'class': 'filter-item',
    'label': 'SKU编码',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'goods_no',
    'placeholder': 'SKU编码'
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

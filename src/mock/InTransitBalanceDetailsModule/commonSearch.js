/*
 * @Descripttion: 推广发布列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-06-27 15:00:37
 */
const searchData = {
  'DocModel': 'InTransitBalanceDetailsModule',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [{
    'type': 'input',
    'span': '6',
    'width': '200px',
    'class': 'filter-item',
    'label': '原始单号',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'src_tid',
    'placeholder': '原始单号'
  },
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

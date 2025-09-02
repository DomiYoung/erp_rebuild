/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-01 14:58:30
 */
const searchData = {
  'DocModel': 'QuartileSafetyStock',
  'isShowMore': false,
  'searchHeaderList': [{
    'type': 'input',
    'class': 'filter-item',
    'label': '商品编码',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'wdt_spec_no',
    'placeholder': '商品编码'
  }],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'QuartileSafetyStockGetPageList'
    }
  }
}

export default searchData

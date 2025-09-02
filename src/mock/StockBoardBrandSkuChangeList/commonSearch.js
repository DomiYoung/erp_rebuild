/*
 * @Descripttion: 出入库汇总数据
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-11-16 19:41:23
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'date',
      'subtype': 'month',
      'disabled': true,
      'width': '130px',
      'value': '',
      'label': '日期',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'clearable': true,
      'class': 'filter-item',
      'key': 'statisticDate',
      sort: 0
    },

    {
      'type': 'input',
      'class': 'filter-item',
      'width': '150px',
      'disabled': true,
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_no',
      'placeholder': ''
    },

    {
      'type': 'input',
      'class': 'filter-item',
      'width': '400px',
      'disabled': true,
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': ''
    }

  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  }

}

export default searchData

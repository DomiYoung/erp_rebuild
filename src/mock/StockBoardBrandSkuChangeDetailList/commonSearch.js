/*
 * @Descripttion: 出入库明细数据
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-11-16 18:20:58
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
      'disabled': true,
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'srcOrderTypeName',
      'placeholder': '请输入出入库类型'
    },

    {
      'type': 'select',
      'span': '6',
      'width': '200px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'warehouseNo',
      'placeholder': '请选择仓库',
      'label': '请选择仓库',
      'dataSourceCode': 'GetWarehouseList'
    },

    {
      'type': 'input',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'stockioNo',
      'placeholder': '请输入单据号'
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

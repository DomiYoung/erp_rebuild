// 用途: 仓库库存配置搜索条件
const searchData = {
  'DocModel': 'WarehouseStockConfig',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'status_no',
      'placeholder': '状态编码'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'status_name',
      'placeholder': '状态名称'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '是否计入可用库存',
      'class': 'filter-item',
      'key': 'is_stock',
      'dataSourceCode': 'common_bool',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '是否可用',
      'class': 'filter-item',
      'key': 'is_enable',
      'dataSourceCode': 'common_bool',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetStockStatusConfigPageList'
    }
  }

}

export default searchData

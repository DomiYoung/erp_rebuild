// NC处理进度
const searchData = {
  'DocModel': 'JdReplenish',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'label': '补货单号',
      'value': '',
      'subtype': 'text',
      'key': 'order_no',
      'class': 'filter-item',
      'placeholder': '补货单号',
      'clearable': true
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_name',
      'placeholder': '品牌',
      'dataSourreId': '32',
      'dataSourceCode': 'JdReplenishBrandName'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'first_property',
      'placeholder': '一级类目',
      'dataSourreId': '32',
      'dataSourceCode': 'JdReplenishFirstProperty'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '发货仓库',
      'dataSourreId': '32',
      'dataSourceCode': 'jd_sale_warehouse'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '39',
      'dataSourceCode': 'CommonApprovalStatus',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '开始时间',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_from',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '结束时间',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_to',
      sort: 0
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      'queryName': 'ExportJdReplenishList'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

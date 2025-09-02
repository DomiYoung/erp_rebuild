// 调拨单
const searchData = {
  'DocModel': 'ShareInventoryTransfer',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'company_code',
      'placeholder': '公司主体',
      'dataSourreId': '32',
      'dataSourceCode': 'XNCompanyList'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '源仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'from_warehouse_no',
      'placeholder': '源仓库',
      'dataSourreId': '32',
      'dataSourceCode': 'xn_all_warehouse_list'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '目标仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'to_warehouse_no',
      'placeholder': '目标仓库',
      'dataSourreId': '32',
      'dataSourceCode': 'xn_all_warehouse_list'
    },
    {
      'type': 'select',
      'width': '100px',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '41',
      'dataSourceCode': 'xn_stock_transfer_status_list'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '调拨单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'transfer_no',
      'placeholder': '调拨单号'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'goods_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建',
      url: '' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

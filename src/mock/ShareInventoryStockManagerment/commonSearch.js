// 库存管理
const searchData = {
  'DocModel': 'ShareInventoryStockManagerment',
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
      'label': '仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '仓库',
      'dataSourreId': '41',
      'dataSourceCode': 'warehourseList'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '41',
      'dataSourceCode': 'GetBrandListForRemote',
      'remote': true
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

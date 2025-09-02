const searchData = {
  // 店铺&仓库关系
  'DocModel': 'CfgShopConfig',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺名称',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllShops'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '发货仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '发货仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllWarehouses'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建'
      // url: '/commonForm/brandAuthTem/BrandAuthTemplate' // 将要前往的路径

    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

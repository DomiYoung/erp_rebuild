const searchData = {
  // 自贸达出库单
  'DocModel': 'LogisticsCarrierManagement',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '承运商类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_type',
      'placeholder': '承运商类型',
      'dataSourreId': '53',
      'dataSourceCode': 'oak_logistics_type'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '承运商',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_carrier_management_id',
      'placeholder': '承运商',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllLogisticsCarrierInfo'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建'
      // url: '/commonForm/brandAuthTem/BrandAuthTemplate' // 将要前往的路径

    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

const searchData = {
  // 运费对账申请单
  'DocModel': 'NcFreightReconApplicationOrder ',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'settlement_time',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'placeholder': '账期'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'recon_status',
      'placeholder': '状态',
      'dataSourreId': '41',
      'dataSourceCode': 'DFReconStatus1'
    },

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '41',
      'dataSourceCode': 'freightGetShopList'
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

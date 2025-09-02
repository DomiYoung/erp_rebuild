const searchData = {
  // 结算税率
  'DocModel': 'NcFreightProviderTaxRate',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物流供应商',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'provider_code',
      'placeholder': '物流供应商',
      'dataSourreId': '53',
      'dataSourceCode': 'GetProvideIdList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '主体公司',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'receive_company_code',
      'placeholder': '主体公司',
      'dataSourreId': '53',
      'dataSourceCode': 'GetLogisticsCompanyList'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/bsc/commonForm/system/VisitRelationTables?type=1' // 将要前往的路径

    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

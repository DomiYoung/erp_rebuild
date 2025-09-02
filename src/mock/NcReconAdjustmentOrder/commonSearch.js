const searchData = {
  // 运费调整单
  'DocModel': 'NcReconAdjustmentOrder',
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
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '41',
      'dataSourceCode': 'DFAddJustMentStatts1'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '物流供应商',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'provider_no',
      'placeholder': '物流供应商',
      'dataSourreId': '41',
      'dataSourceCode': 'frightProvider'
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
    // {
    //   'type': 'select',
    //   'span': '6',
    //   'label': '审批状态',
    //   'value': '',
    //   'subtype': 'text',
    //   'disabled': false,
    //   'multiple': false,
    //   'clearable': true, // 只对单选下拉起效果
    //   'filterable': true,
    //   'placeholder': '审批状态',
    //   'class': 'filter-item',
    //   'key': 'bpm_approval_status',
    //   'dataSourreId': '39',
    //   'dataSourceCode': 'bpm_approval_status',
    //   sort: 0
    // }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建'
      // url: '/doc/commonForm/brandAuthList/BrandAuthApplicationList&backPath=BrandAuthApplicationOrder' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

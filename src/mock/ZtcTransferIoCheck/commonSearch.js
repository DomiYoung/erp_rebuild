const searchData = {
  // 在途仓核对
  'DocModel': 'ZtcTransferIoCheck',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '核对状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'check_status',
      'placeholder': '核对状态',
      'dataSourreId': '53',
      'dataSourceCode': 'ztc_status'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '源仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'from_warehouse_no',
      'placeholder': '源仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWarehouseList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '目标仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'to_warehouse_no',
      'placeholder': '目标仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWarehouseList'
    },
    // {
    //   'type': 'select',
    //   'span': '6',
    //   'class': 'filter-item',
    //   'label': '核对结果',
    //   'value': '',
    //   'subtype': 'text',
    //   'clearable': true, // 只对单选下拉起效果
    //   'filterable': true,
    //   'key': 'check_result',
    //   'placeholder': '核对结果',
    //   'dataSourreId': '53',
    //   'dataSourceCode': 'ztc_result'
    // },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '调拨人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'transfer_user_name',
      'placeholder': '调拨人'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '调拨单号/源单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'transfer_no',
      'placeholder': '调拨单号/源单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '处理单据号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'adj_biz_no',
      'placeholder': '处理单据号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '原调拨单',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'wdt_transfer_no',
      'placeholder': '原调拨单'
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
      'queryName': 'ZtcTransferIoCheck',
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

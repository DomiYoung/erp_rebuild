const searchData = {
  // 存货处理
  'DocModel': 'ZtcTransferInventoryDisposal',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '处理状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'approval_status',
      'placeholder': '处理状态',
      'dataSourreId': '53',
      'dataSourceCode': 'ztc_approval_status'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '生成状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'ztc_has_postdata',
      'placeholder': '生成状态',
      'dataSourreId': '53',
      'dataSourceCode': 'ztc_has_postdata'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '业务单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'adj_biz_no',
      'placeholder': '业务单号'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '出库单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'stockout_no',
      'placeholder': '出库单号'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '处理事由',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'apply_reason',
      'placeholder': '处理事由'
    },

    {
      'type': 'select',
      'span': '6',
      'width': '120px',
      'class': 'filter-item',
      'label': '操作人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'action_user_id',
      'placeholder': '操作人',
      'dataSourreId': '53',
      'dataSourceCode': 'GetUserList'
    },

    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '操作开始时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '操作开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'start_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '操作结束时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '操作结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'end_time',
      sort: 0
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
      label: '导出',
      'queryName': 'ZtcTransferInventoryDisposal'
    }
  },
  searchList: {}

}

export default searchData

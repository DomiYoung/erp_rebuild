const searchData = {
  // 存货处理明细
  'DocModel': 'ZtcTransferInventoryDisposalDT',
  'isShowMore': false,
  'searchHeaderList': [

    {
      'type': 'input',
      'span': '6',
      'width': '150px',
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
      'label': '处理类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'adj_type',
      'placeholder': '处理类型',
      'dataSourreId': '53',
      'dataSourceCode': 'adj_type'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '业务单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'adj_biz_no',
      'placeholder': '业务单号'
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
      'width': '140px',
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
      'width': '140px',
      'label': '操作结束时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '操作结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'end_time',
      sort: 0
    },

    {
      'type': 'select',
      'span': '6',
      'width': '120px',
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
      'type': 'input',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '在途出库单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'stockout_no',
      'placeholder': '在途出库单号'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '货品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'oak_spec_no',
      'placeholder': '货品编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '批次号',
      'value': '',
      'width': '150px',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'batch_no',
      'placeholder': '批次号'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '原调拨单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'transfer_no',
      'placeholder': '原调拨单号'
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
      'queryName': 'ZtcTransferInventoryDisposalDetail'
    }
  },
  searchList: {}

}

export default searchData

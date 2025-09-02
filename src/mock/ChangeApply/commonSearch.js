const searchData = {
  // SPU
  'DocModel': 'ChangeApply',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '申请单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'apply_no',
      'placeholder': '申请单号'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '业务类型',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'business_type',
      'placeholder': '业务类型',
      'dataSourceCode': 'change_apply_order_business_type'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '申请单状态',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '申请单状态',
      'dataSourceCode': 'change_apply_order_status'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '审批状态',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'bpm_approval_status',
      'placeholder': '审批状态',
      'dataSourceCode': 'bpm_approval_status'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '创建人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'create_user_name',
      'placeholder': '创建人'
    },

    {
      'type': 'date',
      'subtype': 'date',
      'span': '3',
      'value': '',
      'width': '140px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'begin_create_time'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '3',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_create_time',
      'width': '140px'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建系列',
      url: '/product/productSeriesDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetChangeApply'
    }
  }
}

export default searchData

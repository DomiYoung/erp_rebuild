const searchData = {
  // 备用金
  'DocModel': 'PettyCash',
  'isShowMore': false,
  'searchHeaderList': [

    {
      'type': 'select',
      'span': '6',
      'width': '130px',
      'class': 'filter-item',
      'label': '核销状态',
      'value': '0',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'written_off_status',
      'placeholder': '核销状态',
      'dataSourreId': '53',
      'dataSourceCode': 'PettyCashWriteOffStatus'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '150px',
      'label': '公司',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'company',
      'placeholder': '公司'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '120px',
      'class': 'filter-item',
      'label': '员工',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'staff',
      'placeholder': '员工'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'label': '用途',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'purpose',
      'placeholder': '用途',
      'dataSourreId': '53',
      'dataSourceCode': 'PettyCashPurpose'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '借款开始时间',
      'width': '140px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '借款开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'loan_date_from',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'width': '140px',
      'span': '6',
      'label': '借款结束时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '借款结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'loan_date_to',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '核销开始时间',
      'width': '140px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '核销开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'written_off_date',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '核销结束时间',
      'width': '140px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '核销结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'written_off_date_to',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '部门',
      'width': '140px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'department',
      'placeholder': '部门'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '110px',
      'label': '部门',
      'value': '',
      'subtype': 'number',
      'clearable': false, // 只对单选下拉起效果
      'key': 'aging',
      'placeholder': '账龄大于 天'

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

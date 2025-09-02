const searchData = {
  'DocModel': 'DimissionHandoverOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '离职人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'dimission_user_id',
      'placeholder': '离职人',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '交接人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'handover_user_id',
      'placeholder': '交接人',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '42',
      'dataSourceCode': 'BaseDataIntDocTransferApproval',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'bpm_approval_status',
      'dataSourreId': '39',
      'dataSourceCode': 'bpm_approval_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '备注',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'remark',
      'placeholder': '备注'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '创建人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'creator',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/doc/commonForm/transferApproval/DimissionHandoverOrder?type=1' // 将要前往的路径
    },
    isShowExport: false
  },
  log: {
    table: 'user_dimission_handover_tbl'
  }
}

export default searchData

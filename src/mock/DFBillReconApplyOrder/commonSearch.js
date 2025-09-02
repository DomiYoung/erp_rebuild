const searchData = {
  'DocModel': 'DFBillReconApplyOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'create_time_start',
      'value-format': 'yyyy-MM-dd',
      'clearable': true,
      'placeholder': '创建时间开始'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'create_time_end',
      'value-format': 'yyyy-MM-dd',
      'clearable': true,
      'placeholder': '创建时间结束'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'settlement_time_start',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'placeholder': '结算周期开始'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'month',
      'key': 'settlement_time_end',
      'value-format': 'yyyy-MM',
      'clearable': true,
      'placeholder': '结算周期结束'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'account_name',
      'clearable': true,
      'placeholder': '对象'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'sales_channel',
      'placeholder': '类型',
      'dataSourreId': '32',
      'dataSourceCode': 'sales_channel'
    },
    {
      'type': 'select',
      'width': '170px',
      'span': '6',
      'class': 'filter-item',
      'label': '对账类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'recon_category',
      'placeholder': '对账类型',
      'dataSourreId': '32',
      'dataSourceCode': 'df_recon_type'
    },
    {
      'type': 'select',
      'width': '150px',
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
      'dataSourceCode': 'DFReconStatus'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/doc/commonForm/brandLeader/BrandLeaderOrder?type=1' // 将要前往的路径
    },
    isShowExport: false
  },
  log: {
    table: 'brand_leader_mapping_tbl'
  }
}

export default searchData

const searchData = {
  // 调整单
  'DocModel': 'DFAdJustMent',
  'isShowMore': false,
  'searchHeaderList': [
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
      'type': 'select',
      'span': '6',
      'label': '修改状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '修改状态',
      'class': 'filter-item',
      'key': 'modified_status',
      'dataSourreId': '39',
      'dataSourceCode': 'DFAdjustModifyStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '打包状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '打包状态',
      'class': 'filter-item',
      'key': 'nc_pack_status',
      'dataSourreId': '39',
      'dataSourceCode': 'DFAdjustPackNcStuas',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '推送状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '推送状态',
      'class': 'filter-item',
      'key': 'nc_push_status',
      'dataSourreId': '39',
      'dataSourceCode': 'DFAdjustPostNcStuas',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

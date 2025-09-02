// NC处理进度
const searchData = {
  'DocModel': 'NcProcessList',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'label': '描述',
      'value': '',
      'subtype': 'text',
      'key': 'description',
      'class': 'filter-item',
      'placeholder': '描述',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '标记',
      'value': '',
      'disabled': false,
      'filterable': true,
      'placeholder': '请选择标记',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'add_conditions',
      'dataSourreId': '28',
      'dataSourceCode': 'nc_process_list_addcondition',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/ncProcessingProgress/NcProcessList?type=1' // 将要前往的路径
    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

const searchData = {
  // NC手动调整应收单
  'DocModel': 'NcHandMadeReceivable',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '单号',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'src_oid',
      'placeholder': '单号'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '文件下拉',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'file_id',
      'placeholder': '文件下拉',
      'dataSourreId': '53',
      'dataSourceCode': 'GetNCHandMadeReceivableFile'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'process_status',
      'placeholder': '状态',
      'dataSourreId': '53',
      'dataSourceCode': 'nc_handmade_status'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '开始时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'start_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '结束时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'end_time',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '上传人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'user_name',
      'placeholder': '上传人'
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
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

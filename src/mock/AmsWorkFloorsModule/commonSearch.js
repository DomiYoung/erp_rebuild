const searchData = {
  // 自贸达入库单
  'DocModel': 'AmsWorkFloorsModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '5',
      'class': 'filter-item',
      'label': '楼层号',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'number',
      'placeholder': '楼层号'
    },
    {
      'type': 'input',
      'span': '5',
      'class': 'filter-item',
      'label': '楼层描述',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'description',
      'placeholder': '楼层描述'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/administration/AmsWorkFloorsModule' // 将要前往的路径

    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

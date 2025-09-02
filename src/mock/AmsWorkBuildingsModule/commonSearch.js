const searchData = {
  // 自贸达入库单
  'DocModel': 'AmsWorkBuildingsModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '5',
      'class': 'filter-item',
      'label': '建筑名称',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'name',
      'placeholder': '建筑名称'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/administration/AmsWorkBuildingsModule' // 将要前往的路径

    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

const searchData = {
  // 自贸达入库单
  'DocModel': 'AmsWorkAreasModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '5',
      'class': 'filter-item',
      'label': '区域名称',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'name',
      'placeholder': '区域名称'
    },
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
      'label': '建筑名称',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'buildings_name',
      'placeholder': '建筑名称'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/administration/AmsWorkAreasModule' // 将要前往的路径

    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

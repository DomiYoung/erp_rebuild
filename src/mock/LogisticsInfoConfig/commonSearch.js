const searchData = {
  // 物流配置查询页面
  'DocModel': 'LogisticsInfoConfig',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '承运商类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_type',
      'placeholder': '承运商类型',
      'dataSourreId': '53',
      'dataSourceCode': 'oak_logistics_type'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '承运商',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_carrier_management_id',
      'placeholder': '承运商',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllLogisticsCarrierInfo'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWareHouseInfo'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '禁止状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'deleted',
      'placeholder': '禁止状态',
      'dataSourreId': '53',
      'dataSourceCode': 'deleted_type'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'label': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'logistics_code',
      'placeholder': '旺店通物流编号'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'wdt_logistics_name',
      'placeholder': '旺店通物流名称'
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

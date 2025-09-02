const searchData = {
  // 在途仓明细
  'DocModel': 'ZtcStockInventoryDetail',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'month',
      'span': '6',
      'label': '台账月份',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth() < 10 ? ('0' + new Date().getMonth()) : new Date().getMonth()),
      // 'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '台账月份',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'statistic_date_ym',
      sort: 0
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'org_code',
      'placeholder': '公司主体',
      'dataSourreId': '53',
      'dataSourceCode': 'nc_org'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '财务一级分类',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'level1_code',
      'placeholder': '财务一级分类',
      'dataSourreId': '53',
      'dataSourceCode': 'level_one'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'brand_name',
      'placeholder': '品牌'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '源仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'outstorcode',
      'placeholder': '源仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWarehouseList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '目标仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'instorcode',
      'placeholder': '目标仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWarehouseList'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '货品编号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'oak_spec_no',
      'placeholder': '货品编号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'NC物料编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'mater_code',
      'placeholder': 'NC物料编码'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '调拨单号/源单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'src_order_no',
      'placeholder': '调拨单号/源单号'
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

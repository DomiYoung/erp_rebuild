const searchData = {
  // 新增物流
  'DocModel': 'CfgLogisticsConfig',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '旺店通物流编号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'logistics_no',
      'placeholder': '旺店通物流编号'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物流信息',
      'value': '',
      'subtype': 'text',
      'remote': 'true',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_code',
      'placeholder': '物流信息',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllLogistics'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '邮寄类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'pay_type',
      'placeholder': '邮寄类型',
      'dataSourreId': '53',
      'dataSourceCode': 'logistics_pay_type'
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
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    'formItemList': [ // 折叠菜单中的配置项

      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_from',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_to',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '更新时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_from',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '更新时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_to',
        sort: 0
      }
    ]
  }

}

export default searchData

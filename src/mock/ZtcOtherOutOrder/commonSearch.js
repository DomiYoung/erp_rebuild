const searchData = {
  // 在途仓出库单
  'DocModel': 'ZtcOtherOutOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'company_code',
      'placeholder': '公司主体',
      'dataSourreId': '32',
      'dataSourceCode': 'nc_org'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '推送状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'ztc_push_status',
      'placeholder': '推送状态',
      'dataSourreId': '53',
      'dataSourceCode': 'ztc_push_status'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': 'nc交易类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'ztc_billtype',
      'placeholder': 'nc交易类型',
      'dataSourreId': '53',
      'dataSourceCode': 'ztc_billtype'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'nc推送单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'sourcecode',
      'placeholder': 'nc推送单号'
    },

    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '单据时间开始',
      'width': '130px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '单据时间开始',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'nc_start_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '单据时间结束',
      'width': '130px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '单据时间结束',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'nc_end_time',
      sort: 0
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '推送人',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'push_user',
      'placeholder': '推送人'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '出库单号',
      'width': '140px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'stockout_no',
      'placeholder': '出库单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '业务单号',
      'width': '140px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'adj_biz_no',
      'placeholder': '业务单号'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '钉钉/飞书审批编号',
      'width': '130px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'business_id',
      'placeholder': '钉钉/飞书审批编号'
    },

    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': 'nc生成开始',
      'width': '130px',
      'value': new Date().getFullYear() + '-' + new Date().getMonth() + '-' + new Date().getDate(),
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': 'nc生成开始',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'stock_start_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': 'nc生成结束',
      'width': '130px',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth() + 1) + '-' + new Date().getDate() + ' 23:59:59',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': 'nc生成结束',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'stock_end_time',
      sort: 0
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
      'queryName': 'ZtcOtherOutOrder',
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

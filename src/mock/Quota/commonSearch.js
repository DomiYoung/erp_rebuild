
const searchData = {
  // 采购供货价列表
  'DocModel': 'Quota',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '主体公司',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'org_code',
      'placeholder': '主体公司',
      'dataSourceCode': 'GetLogisticsCompanyList'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'archive_name',
      'placeholder': '客户主体名称'
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '旺店通店铺名称',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '旺店通店铺名称',
      'dataSourceCode': 'quota_shop_tbl'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '92',
      'dataSourceCode': 'nc_quota_tbl_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '负责人',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'create_user_id',
      'placeholder': '负责人',
      'dataSourceCode': 'quota_erp_user_tbl'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'width': '150px',
      'placeholder': '截止有效期开始',
      'clearable': true,
      'class': 'filter-item',
      'key': 'start_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '截止有效期结束',
      'width': '150px',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_time',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '只看逾期用户',
      'class': 'filter-item',
      'key': 'late',
      'dataSourreId': '92',
      'dataSourceCode': 'commonBool',
      sort: 0
    }
  ],

  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/finance/CreditApplyDetail?type=1' // 将要前往的路径
    },

    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

// NC处理进度
const searchData = {
  'DocModel': 'NcProcessList',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'head_code',
      'placeholder': '公司主体',
      'dataSourreId': '32',
      'dataSourceCode': 'GetCompanyList'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'business_type',
      'placeholder': '业务类型',
      'dataSourreId': '32',
      'dataSourceCode': 'its_business_type'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'provider_company_code',
      'placeholder': '内部供应商',
      'dataSourreId': '32',
      'dataSourceCode': 'GetCompanyList'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'apply_status',
      'dataSourreId': '39',
      'dataSourceCode': 'its_apply_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '推送NC',
      'value': '',
      'disabled': false,
      'filterable': true,
      'placeholder': '推送NC',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'nc_push_status',
      'dataSourreId': '28',
      'dataSourceCode': 'its_nc_push_status',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '实付时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'begin_create_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '实付时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'payment_data_end',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'label': '结算单号',
      'value': '',
      'subtype': 'text',
      'key': 'settlement_no',
      'class': 'filter-item',
      'placeholder': '结算单号',
      'clearable': true
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetInnerTradePaymentApplyList'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

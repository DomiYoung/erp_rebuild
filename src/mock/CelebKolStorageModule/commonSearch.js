const searchData = {
  'DocModel': 'CelebKolStorageModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'storage_no',
      'clearable': true,
      'placeholder': '入库单号'
    },
    {
      'type': 'select',
      'width': '100px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'storage_type',
      'placeholder': '单据类型',
      'dataSourceCode': 'celeb_work_storage_type'
    },
    {
      'type': 'select',
      'width': '100px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'doc_type',
      'placeholder': '业务类型',
      'dataSourceCode': 'celeb_work_storage_doc_type'
    },
    {
      'type': 'date',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'key': 'storage_date_begin',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'clearable': true,
      'placeholder': '入库日期起'
    },
    {
      'type': 'date',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'key': 'storage_date_end',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'clearable': true,
      'placeholder': '入库日期止'
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'provider_name',
      'clearable': true,
      'placeholder': '供应商'
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'create_user_name',
      'clearable': true,
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetCelebStorageList'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'span': '12',
        'label': '验收单号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'ys_nos',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '发布单号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'fb_nos',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '结算明细行号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'order_no',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '采购订单行号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'es_from_po_num',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '物料编码',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'es_item_code',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '物料名称',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'es_item_name',
        'placeholder': '请填写'
      },
      {
        'type': 'select',
        'span': '12',
        'label': '付款公司',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择',
        'clearable': true,
        'filterable': true,
        'class': 'filter-item',
        'key': 'pay_company_no',
        'dataSourceCode': 'Pay_GetCompanyListByUser',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'label': '币种',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择',
        'class': 'filter-item',
        'key': 'currency_code',
        'dataSourceCode': 'currency'
      },
      {
        'type': 'number',
        'span': '12',
        'class': 'filter-item',
        'label': '入库金额起',
        'value': undefined,
        'subtype': 'text',
        'key': 'amount_begin',
        'precision': 2,
        'min': 0,
        'placeholder': '请输入',
        'clearable': true
      },
      {
        'type': 'number',
        'span': '12',
        'class': 'filter-item',
        'label': '入库金额止',
        'value': undefined,
        'subtype': 'text',
        'key': 'amount_end',
        'precision': 2,
        'min': 0,
        'placeholder': '请输入',
        'clearable': true
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_begin'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '创建时间止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'create_time_end'
      },
      {
        'type': 'select',
        'label': '推送SRM状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'push_status_srm',
        'placeholder': '请选择',
        'dataSourceCode': 'celeb_plateform_push_status'
      },
      {
        'type': 'select',
        'label': '推送NC状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'push_status_nc',
        'placeholder': '请选择',
        'dataSourceCode': 'celeb_plateform_push_status'
      }
    ]
  }
}

export default searchData

const searchData = {
  // 其他入库申请单
  'DocModel': 'QtStockinApplyOrder',
  'isShowMore': true, // 是否显示更多筛选条件
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      width: '150px',
      'class': 'filter-item',
      'label': '申请单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'order_no',
      'placeholder': '申请单号'
    },
    {
      'type': 'select',
      'span': '8',
      width: '180px',
      'class': 'filter-item',
      'label': '单据类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'multiple': true,
      'collapse-tags': true,
      'filterable': true,
      'key': 'business_type',
      'placeholder': '单据类型',
      'dataSourreId': '78',
      'dataSourceCode': 'qtstockin_business_type_new'
    },
    {
      'type': 'select',
      'span': '8',
      width: '200px',
      'class': 'filter-item',
      'label': '入库仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'multiple': true,
      'collapse-tags': true,
      'key': 'warehouse_no',
      'placeholder': '仓库',
      'dataSourreId': '79',
      'dataSourceCode': 'GetStockIoWarehouse'
    },
    {
      'type': 'select',
      'span': '6',
      width: '180px',
      'label': '单据状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': true,
      'collapse-tags': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '单据状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '39',
      'dataSourceCode': 'qtstockin_order_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      width: '120px',
      'label': '同步状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '同步状态',
      'class': 'filter-item',
      'key': 'tong_approval_status',
      'dataSourreId': '39',
      'dataSourceCode': 'qtstock_push_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      width: '120px',
      'label': '入库状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '入库状态',
      'class': 'filter-item',
      'key': 'stock_approval_status',
      'dataSourreId': '39',
      'dataSourceCode': 'qt_in_process_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      width: '120px',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'bpm_approval_status',
      'dataSourreId': '39',
      'dataSourceCode': 'bpm_approval_status',
      sort: 0
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'span': '12',
        'label': '商品编码',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'fb_no',
        'placeholder': '请填写'
      },

      {
        'type': 'input',
        'span': '12',
        'label': '商品名称',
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
        'label': '制单人',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'es_item_name',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '审批人',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'approve_name',
        'placeholder': '请填写'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '制单日期起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_create_time'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '制单日期止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'end_create_time'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审批日期起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'approval_create_time'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '审批日期止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'approval_end_create_time'
      }
    ]
  },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/businessInventoryManagement/qtStockinApplyOrder?type=1' // 将要前往的路径
    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  }

}

export default searchData

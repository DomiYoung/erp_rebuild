// 内部交易退货订单
const searchData = {
  'DocModel': 'ShareInventoryInternalRefund',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '开始时间',
      'value': '',
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'order_time_begin',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '结束时间',
      'value': '',
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'order_time_end',
      sort: 0
    },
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
      'key': 'main_company_code',
      'placeholder': '公司主体',
      'dataSourreId': '32',
      'dataSourceCode': 'XNCompanyList'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_code',
      'placeholder': '仓库',
      'dataSourreId': '41',
      'dataSourceCode': 'warehourseList'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '41',
      'dataSourceCode': 'shop_code'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '客户网名',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'buyer_nick',
      'placeholder': '客户网名',
      'dataSourreId': '41',
      'dataSourceCode': 'customer_nick_name'
    },

    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '退货单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'refund_no',
      'placeholder': '退货单号'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '订单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'trade_no',
      'placeholder': '订单号'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'goods_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建',
      url: '' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

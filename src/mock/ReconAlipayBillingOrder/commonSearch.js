const searchData = {
  'DocModel': 'ReconAlipayBillingOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'width': '200px',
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
      'dataSourceCode': 'shop_tbl_bill'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'payment_date_time',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'placeholder': '账期'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'order_id',
      'placeholder': '原始单号'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '41',
      'dataSourceCode': 'recon_alipay_billing_order_tbl_status'
    },

    

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: false
  }
}

export default searchData

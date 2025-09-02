const searchData = {
  // 运费挂账
  'DocModel': 'NcFreightChargeOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      // 'subtype': 'month',
      'span': '6',
      'width': '130px',
      'label': '账期开始',
      'value': new Date().getFullYear() + '-' + new Date().getMonth() + '-' + new Date().getDate(),
      // 'format': 'yyyy-MM',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '账期开始',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'payment_days_begin',
      sort: 0
    },
    {
      'type': 'date',
      // 'subtype': 'month',
      'span': '6',
      'width': '130px',
      'label': '账期结束',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth() + 1) + '-' + new Date().getDate(),
      // 'format': 'yyyy-MM',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '账期结束',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'payment_days_end',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '签收状态',
      'width': '115px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'sign_status',
      'placeholder': '签收状态',
      'dataSourreId': '53',
      'dataSourceCode': 'nc_freight_sign_status'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '挂账类型',
      'width': '115px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'charge_type',
      'placeholder': '挂账类型',
      'dataSourreId': '53',
      'dataSourceCode': 'nc_freight_charge_type'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '业务类型',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'source_type',
      'placeholder': '业务类型',
      'dataSourreId': '53',
      'dataSourceCode': 'nc_freight_source_type'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '130px',
      'label': 'JY单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'trade_no',
      'placeholder': 'JY单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '130px',
      'label': '物流单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'logistics_no',
      'placeholder': '物流单号'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物流供应商',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'provider_no',
      'placeholder': '物流供应商',
      'dataSourreId': '53',
      'dataSourceCode': 'frightProvider'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '对账状态',
      'width': '115px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'writeoff_status',
      'placeholder': '对账状态',
      'dataSourreId': '53',
      'dataSourceCode': 'nc_freight_writeoff_status'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '53',
      'dataSourceCode': 'freightGetShopList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '仓库',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWarehouseList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物流公司',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_code',
      'placeholder': '物流公司',
      'dataSourreId': '53',
      'dataSourceCode': 'getLogisticsDropDate'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '客商',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'custcode',
      'placeholder': '客商',
      'dataSourreId': '53',
      'dataSourceCode': 'GetCustomerCodeList'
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

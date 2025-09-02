const searchData = {
  // 运费对账明细
  'DocModel': 'NcReconProcessingMappingOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'key': 'charge_create_time',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'placeholder': '挂账月份'
    },

    {
      'type': 'select',
      'width': '170px',
      'span': '6',
      'class': 'filter-item',
      'label': '对账状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'writeoff_status',
      'placeholder': '对账状态',
      'dataSourreId': '41',
      'dataSourceCode': 'bill_detail_writeoff_status'
    },
    {
      'type': 'select',
      'width': '170px',
      'span': '6',
      'class': 'filter-item',
      'label': '对账结果',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'match_status',
      'placeholder': '对账结果',
      'dataSourreId': '41',
      'dataSourceCode': 'recon_result'
    },
    {
      'type': 'select',
      'width': '180px',
      'span': '6',
      'class': 'filter-item',
      'label': '物流供应商',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'provider_no',
      'placeholder': '物流供应商',
      'dataSourreId': '41',
      'dataSourceCode': 'frightProvider'
    },
    {
      'type': 'input',
      'span': '6',

      'class': 'filter-item',
      'width': '180px',
      'label': 'JY单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'source_data_no',
      'placeholder': 'JY单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'label': '单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'logistics_no',
      'placeholder': '单号'
    },

    {
      'type': 'select',
      'width': '180px',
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
      'dataSourceCode': 'freightGetShopList'
    },
    {
      'type': 'select',
      'width': '180px',
      'span': '6',
      'class': 'filter-item',
      'label': '单据类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'data_source',
      'placeholder': '单据类型',
      'dataSourreId': '41',
      'dataSourceCode': 'Nc_freight_processing_mapping_data_source'
    },
    {
      'type': 'date',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth()),
      'key': 'processing_create_time',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'placeholder': '对账月份'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建'
      // url: '/doc/commonForm/brandAuthList/BrandAuthApplicationList&backPath=BrandAuthApplicationOrder' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

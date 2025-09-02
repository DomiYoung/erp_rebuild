const searchData = {
  // 品牌授权一览
  'DocModel': 'CelebPromoteBrandPaycompanyModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '8',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'brand_code',
      'placeholder': '品牌',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'GetBrandListAndSort'
    },
    {
      'type': 'select',
      'span': '8',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'biz_customer_id',
      'placeholder': '公司主体',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'Pay_GetCompanyListByUser'
    },
    {
      'type': 'select',
      'span': '8',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'placeholder': '币种',
      'clearable': true, // 只对单选下拉起效果
      'key': 'currency',
      'dataSourreId': '14',
      'dataSourceCode': 'currency'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/celeb/commonForm/kolPurchase/CelebPromoteBrandPaycompanyModule?type=1' // 将要前往的路径

    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData

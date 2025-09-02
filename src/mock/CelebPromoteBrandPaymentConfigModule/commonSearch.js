/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-03-08 19:25:15
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'CelebPromoteBrandPaymentConfigModule',
  'isShowMore': false,
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/celeb/commonForm/kolPurchase/CelebPromoteBrandPaymentConfigModule?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetCelebPromoteBrandPaymentConfigList'
    }
  },
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListForRemote'
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'width': '100px',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '129',
      'dataSourceCode': 'celeb_plateform_recharge_status'
    },
    {
      'type': 'input',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'key': 'provider_name',
      'class': 'filter-item',
      'placeholder': '供应商',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'key': 'service_content_name',
      'class': 'filter-item',
      'placeholder': '服务内容',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'org_code',
      'placeholder': '付款公司',
      'dataSourreId': '104',
      'dataSourceCode': 'GetInternalCompanyList'
    }
  ]
}

export default searchData

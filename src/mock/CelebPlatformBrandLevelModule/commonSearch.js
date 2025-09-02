/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'CelebPlatformBrandLevelModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '12',
      'width': '200px',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'multiple': false,
      'collapse-tags': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListAndSort'
    },
    {
      'type': 'select',
      'span': '12',
      'width': '200px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '平台',
      'class': 'filter-item',
      'key': 'platform_code',
      'dataSourceCode': 'cele_plateform_code',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'width': '200px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'user_name',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetCelebPlatformBrandLevelList'
    },
    isCreateCheck: true,
    createOptions: {
      label: '创建红人量级配置',
      url: '/celeb/commonForm/kolPurchase/CelebPlatformBrandLevelModule?type=1' // 将要前往的路径

    }
  }
}

export default searchData

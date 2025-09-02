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
  'DocModel': 'FxSellerShopMappingModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '关联状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '关联状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'change_type',
      'dataSourreId': '25',
      'dataSourceCode': 'fx_change_type',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'shop_code',
      'placeholder': '店铺编码'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'shop_name',
      'placeholder': '店铺名称'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'customer_name',
      'placeholder': '客户网名/昵称'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'seller_nickname',
      'placeholder': '客户名称'
    },
    {
      'type': 'input',
      'label': '客户编码',
      'span': '12',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'customer_code',
      'placeholder': '客户编码'
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [

      {
        'type': 'select',
        'span': '12',
        'width': '150px',
        'label': '店铺状态',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'status',
        'dataSourreId': '25',
        'dataSourceCode': 'action_flag_all',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'width': '150px',
        'label': '店铺类型',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'shop_type',
        'dataSourreId': '25',
        'dataSourceCode': 'fx_shop_type',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'width': '150px',
        'label': '销售平台',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'sales_platform',
        'dataSourreId': '25',
        'dataSourceCode': 'platform_type',
        sort: 0
      }
    ] },
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetFxSellerShopMappingList'
    }
  }
}

export default searchData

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
  'DocModel': 'SystemAccountModule',
  'isShowMore': true,
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建系统账户',
      url: '/celeb/commonForm/platformRecharge/SystemAccountModule?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetSystemAccountList'
    }
  },
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'value': '',
      'label': '系统账户编号',
      'subtype': 'text',
      'key': 'system_account_no',
      'class': 'filter-item',
      'placeholder': '系统账户编号',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'value': '',
      'label': '系统账户名',
      'subtype': 'text',
      'width': '150px',
      'key': 'system_account_name',
      'class': 'filter-item',
      'placeholder': '系统账户名',
      'clearable': true
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '账户类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'account_type',
      'placeholder': '账户类型',
      'dataSourreId': '129',
      'dataSourceCode': 'celeb_plateform_recharge_account_type'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '投放工具',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'tool_no',
      'placeholder': '投放工具',
      'dataSourreId': '129',
      'dataSourceCode': 'GetAllTool'
    },
    {
      'type': 'input',
      'span': '6',
      'value': '',
      'label': '供应商',
      'subtype': 'text',
      'key': 'provider_name',
      'class': 'filter-item',
      'placeholder': '供应商',
      'clearable': true
    },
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
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '104',
      'dataSourceCode': 'GetShopListForRemote'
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
      'width': '150px',
      'label': '创建人',
      'subtype': 'text',
      'key': 'create_user_name',
      'class': 'filter-item',
      'placeholder': '创建人',
      'clearable': true
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '180px',
    inline: false,
    'formItemList': [
      {
        'type': 'select',
        'label': '结算方式',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'invoice_type_value',
        'dataSourceCode': 'celeb_plateform_invoice_type',
        sort: 0
      },
      {
        'type': 'select',
        'label': '是否创建平台账户',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'is_create_plateform_value',
        'dataSourceCode': 'common_bool',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'label': '平台账户余额起',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'begin_platform_balance',
        'placeholder': '请输入'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '平台账户余额止',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'end_platform_balance',
        'placeholder': '请输入'
      },
      {
        'type': 'select',
        'label': '是否支持自动付款',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'is_auto_pay',
        'dataSourceCode': 'common_bool',
        sort: 0
      }
    ] }
}

export default searchData

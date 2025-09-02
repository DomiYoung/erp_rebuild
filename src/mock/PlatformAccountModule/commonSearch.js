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
  'DocModel': 'PlatformAccountModule',
  'isShowMore': false,
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建平台账户',
      url: '/celeb/commonForm/platformRecharge/PlatformAccountModule?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetPlatformAccountList'
    }
  },
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'value': '',
      'label': '平台账户编号',
      'subtype': 'text',
      'key': 'plateform_account_no',
      'class': 'filter-item',
      'placeholder': '平台账户编号',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '150px',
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
      'width': '150px',
      'value': '',
      'label': '平台账户id',
      'subtype': 'text',
      'key': 'plateform_account_id',
      'class': 'filter-item',
      'placeholder': '平台账户id',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'value': '',
      'label': '平台账户名',
      'subtype': 'text',
      'key': 'plateform_account_name',
      'class': 'filter-item',
      'placeholder': '平台账户名',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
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
      'type': 'input',
      'span': '6',
      'width': '150px',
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
      'label': '状态',
      'width': '150px',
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
    },
    {
      'type': 'input',
      'span': '6',
      'value': '',
      'width': '150px',
      'label': '系统账户编号',
      'subtype': 'text',
      'key': 'system_account_no',
      'class': 'filter-item',
      'placeholder': '系统账户编号',
      'clearable': true
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData

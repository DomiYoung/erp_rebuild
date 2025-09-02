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
  'DocModel': 'AdvertisingToolsModule',
  'isShowMore': false,
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/celeb/commonForm/platformRecharge/AdvertisingToolsModule?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetAdvertisingToolsList'
    }
  },
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'value': '',
      'label': '投放工具编码',
      'subtype': 'text',
      'key': 'tool_no',
      'class': 'filter-item',
      'placeholder': '投放工具编码',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'width': '150px',
      'value': '',
      'label': '投放工具名称',
      'subtype': 'text',
      'key': 'tool_name',
      'class': 'filter-item',
      'placeholder': '投放工具名称',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '150px',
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
      'width': '150px',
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
      'width': '150px',
      'value': '',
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
    'labelWidth': '100px'
  }
}

export default searchData

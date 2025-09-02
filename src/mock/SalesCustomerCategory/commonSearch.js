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
  'DocModel': 'SalesCustomerCategory',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'status',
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
      'key': 'customer_category_name',
      'placeholder': '客户分类名称'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '客户渠道',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '客户渠道',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'sales_channel',
      'dataSourreId': '25',
      'dataSourceCode': 'GetSalesChannelList',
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
      'key': 'remark',
      'placeholder': '备注'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'label': '创建时间起',
      'value': '',
      'format': 'yyyy-MM-dd 00:00:00',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_start'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'label': '创建时间止',
      'format': 'yyyy-MM-dd 23:59:59',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_end'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'SalesCustomerCategoryList'
    }
  }
}

export default searchData

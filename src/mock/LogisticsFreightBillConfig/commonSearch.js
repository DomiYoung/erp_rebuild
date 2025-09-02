/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
import { getPreviousMonth } from '@/utils/index'

const searchData = {
  'DocModel': 'LogisticsFreightBillConfig',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'month',
      'width': '150px',
      'span': '6',
      'value': getPreviousMonth(), // 默认当月的前一个月
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '发货月份',
      'clearable': true,
      'class': 'filter-item',
      'key': 'process_month',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '主体公司',
      'width': '200px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'company_code',
      'placeholder': '请选择主体公司',
      'dataSourceCode': 'GetLogisticsCompanyList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物流供应商',
      'width': '200px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'provider_no',
      'placeholder': '请选择物流供应商',
      'dataSourceCode': 'GetProvideIdList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '仓库',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '请选择发货仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWareHouseInfo'
    },
    {
      'type': 'select',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '请选择对账状态',
      'class': 'filter-item',
      'key': 'logistics_expense_status',
      'dataSourceCode': 'logistics_expense_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '请选择SRM状态',
      'class': 'filter-item',
      'key': 'srm_status',
      'dataSourceCode': 'logistics_expense_srm_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '请选择NC状态',
      'class': 'filter-item',
      'key': 'nc_status',
      'dataSourceCode': 'logistics_expense_nc_status',
      sort: 0
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
}

export default searchData

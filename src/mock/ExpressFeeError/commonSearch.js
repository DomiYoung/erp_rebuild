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
  'DocModel': 'ExpressFeeError',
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
      'key': 'finance_month',
      sort: 0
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
      'placeholder': '仓库',
      'dataSourreId': '53',
      'dataSourceCode': 'GetWareHouseInfo'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物流',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_code',
      'placeholder': '物流',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllLogisticsCarrierInfo'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '失败原因',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'error_type',
      'placeholder': '失败原因',
      'dataSourreId': '53',
      'dataSourceCode': 'GetFreightErrorCode'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'ExpressFeeErrorHeader'
    }
  }
}

export default searchData

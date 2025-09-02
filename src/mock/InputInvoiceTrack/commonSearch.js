/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-03-08 19:25:15
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonSearch.js
 * Think first, Program later
 */
import { getPreviousMonth, parseTime } from '@/utils/index'
const endTime = parseTime(Date.now(), '{y}-{m}-{d}')
const searchData = {
  'DocModel': 'InputInvoiceTrack',
  'isShowMore': true, // 是否展示筛选条件插槽
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetInputInvoiceTrackList'
    }
  },
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'label': '店铺',
      'value': '',
      'width': '150px',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '店铺',
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'GetShopByUser',
      'sort': 0
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '主体公司',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'company_code',
      'placeholder': '主体公司',
      'dataSourceCode': 'GetLogisticsCompanyList'
    },
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'label': '发票号',
      'subtype': 'text',
      'key': 'invoice_no',
      'class': 'filter-item',
      'placeholder': '发票号',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'label': '平台订单号',
      'subtype': 'text',
      'key': 'account_id',
      'class': 'filter-item',
      'placeholder': '平台订单号',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '推送预记账',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'push_status',
      'placeholder': '推送预记账',
      'dataSourceCode': 'jxfp_push_status'
    },
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'label': '销售方名称',
      'subtype': 'text',
      'key': 'seller_name',
      'class': 'filter-item',
      'placeholder': '销售方名称',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'label': '发票类型',
      'subtype': 'text',
      'key': 'title',
      'class': 'filter-item',
      'placeholder': '发票类型',
      'clearable': true
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '发票日期起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请填写',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'bill_date_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '发票日期止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请填写',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'bill_date_end',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审核通过时间起',
        'value': `${getPreviousMonth()}-01 00:00:00`,
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请填写',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'approval_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审核通过时间止',
        'value': `${endTime} 23:59:59`,
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请填写',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'approval_time_end',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'value': '',
        'label': '业务单号',
        'subtype': 'text',
        'key': 'sourcecode',
        'class': 'filter-item',
        'placeholder': '业务单号',
        'clearable': true
      }
    ]
  }
}

export default searchData

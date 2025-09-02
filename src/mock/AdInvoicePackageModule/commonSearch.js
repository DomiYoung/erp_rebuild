/*
 * @Descripttion: 广告发票列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-09 13:31:34
 */
import { parseTime } from '@/utils/index'
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'purchaser_name',
      'placeholder': '购买方/公司'
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'sales_name',
      'placeholder': '供应商/销售方'
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'invoice_no',
      'placeholder': '发票号'
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'settlement_no',
      'placeholder': '源单单号'
    },
    {
      'width': '130px',
      'type': 'date',
      'subtype': 'date',
      'value': parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}'), // 默认当天
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '开票日期起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'invoice_date_start',
      sort: 0
    },
    {
      'width': '130px',
      'type': 'date',
      'subtype': 'date',
      'value': parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}'), // 默认当天
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '开票日期止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'invoice_date_end',
      sort: 0
    },
    {
      'type': 'select',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '发票类型',
      'key': 'invoice_bill_type',
      'dataSourceCode': 'invoice_bill_type',
      sort: 0
    },
    {
      'type': 'select',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '发票状态',
      'key': 'invoice_status',
      'dataSourceCode': 'ad_invoice_status',
      sort: 0
    },
    {
      'type': 'select',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '查验状态',
      'key': 'check_status',
      'dataSourceCode': 'ad_invoice_check_status',
      sort: 0
    },
    {
      'type': 'select',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '报销状态',
      'key': 'reimbursement_status',
      'dataSourceCode': 'ad_reimbursement_status',
      sort: 0
    },
    {
      'type': 'input',
      'width': '120px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'out_realname',
      'placeholder': '真实用户名'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: false
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false
  }
}

export default searchData

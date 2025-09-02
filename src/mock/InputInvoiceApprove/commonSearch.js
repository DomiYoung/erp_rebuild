/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-17 10:26:40
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-09-10 11:25:49
 */
import { parseTime } from '@/utils/index'
let year = new Date().getFullYear()
let month = new Date().getMonth()
// 处理跨年
if (month === 0) {
  year = year - 1
  month = 12
}
if (month < 10) {
  month = '0' + month
}
const lastDate = year + '-' + month + '-' + '01' // 上个月的第一天
const initHandoverDateStart = parseTime(new Date(lastDate), '{y}-{m}-{d}')

const searchData = {
  'DocModel': 'InputInvoiceApprove',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '100px',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'bpm_approval_status',
      'dataSourreId': '39',
      'dataSourceCode': 'bpm_approval_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '店铺',
      'value': '',
      'width': '150px',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'placeholder': '店铺',
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'GetShopByUser',
      'sort': 0
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'company_code',
      'placeholder': '公司主体',
      'dataSourceCode': 'GetLogisticsCompanyList'
    },
    {
      'type': 'input',
      'class': 'filter-item',
      'label': '发票号',
      'width': '150px',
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
      'key': 'order_no',
      'placeholder': '交接单据号'
    },
    {
      'type': 'select',
      'label': '审批状态',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'approve_status',
      'dataSourceCode': 'jxfp_approve_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '验真状态',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'is_true_status',
      'placeholder': '验真状态',
      'dataSourceCode': 'jxfp_is_true_status'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'push_status',
      'placeholder': '推送预记账',
      'dataSourceCode': 'jxfp_push_status'
    },
    {
      'type': 'date',
      'span': '6',
      'value': initHandoverDateStart, // 默认为上月1号
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '交接日期起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'handover_date_start'
    },
    {
      'type': 'date',
      'width': '130px',
      'span': '6',
      'value': parseTime(new Date(new Date().getTime()), '{y}-{m}-{d} 23:59:59'), // 默认当天
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '交接日期止',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'handover_date_end'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '120px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'output_name',
      'placeholder': '客户名称'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      url: '/invoice/InputInvoiceApproveDetail' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetInputInvoiceList'
    }
  }
}

export default searchData

/**
 * 格式化日期为 YYYY-MM 格式
 * @param {number} year - 年份
 * @param {number} month - 月份(0-11)
 * @returns {string} 格式化后的日期字符串
 */
function formatDate(year, month) {
  // 处理月份为 0 的情况
  if (month === 0) {
    year = year - 1
    month = 12
  }
  // 格式化月份
  month = month < 10 ? '0' + month : month
  return year + '-' + month
}

var now = new Date()
var year = now.getFullYear()
var month = now.getMonth()

var startDate = formatDate(year, month) + '-15 00:00:00'
var endDate = formatDate(year, month + 1) + '-15 23:59:59'

const searchData = {
  // 发票进度明细
  'DocModel': 'NcInvoiceCheckProgress',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'width': '120px',
      'label': '上传开始时间',
      'value': startDate,
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '上传开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'start_time',
      sort: 0
    },
    {
      'type': 'date',
      'span': '6',
      'width': '120px',
      'label': '上传结束时间',
      'value': endDate,
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '上传结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'end_time',
      sort: 0
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '处理状态',
      'multiple': true,
      'value': ['0', '-3'],
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'process_status',
      'placeholder': '处理状态',
      'dataSourreId': '165',
      'dataSourceCode': 'paperinvoice_process_status'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'invoice_no',
      'clearable': true,
      'placeholder': '发票号'
    },
    {
      'type': 'select',
      'width': '100px',
      'span': '6',
      'class': 'filter-item',
      'label': '是否代发',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'isDF',
      'placeholder': '是否代发',
      'dataSourreId': '165',
      'dataSourceCode': 'paper_invoice_is_df'
    },
    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'src_oid',
      'clearable': true,
      'placeholder': '单号'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'NcInvoiceCheckProgress'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    'formItemList': [ // 折叠菜单中的配置项
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '发票类型',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'invoice_type',
        'placeholder': '发票类型',
        'dataSourreId': '165',
        'dataSourceCode': 'paper_invoice_invoice_type'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '开票客户',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'invoice_nc_customer_no',
        'placeholder': '开票客户',
        'dataSourreId': '165',
        'dataSourceCode': 'GetNCCustomer'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '店铺',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'nc_shop_no',
        'placeholder': '店铺',
        'dataSourreId': '165',
        'dataSourceCode': 'GetNCShopNameByNCShopNo'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '发票业务',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'invoice_ckorder_tkorder',
        'placeholder': '发票业务',
        'dataSourreId': '165',
        'dataSourceCode': 'paper_invoice_ckorder_tkorder'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '上传人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'upload_user_id',
        'placeholder': '上传人',
        'dataSourreId': '165',
        'dataSourceCode': 'GetUserList'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '开票类型',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'is_outorder_customer_push',
        'placeholder': '开票类型',
        'dataSourreId': '165',
        'dataSourceCode': 'paper_invoice_customer_push'
      }
    ]
  }

}

export default searchData

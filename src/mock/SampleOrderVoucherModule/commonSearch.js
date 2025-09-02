/*
 * @Descripttion: 样品下单税费凭证
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-09-05 15:48:48
 */
const currentMonth = new Date().getMonth()
const currentYear = new Date().getFullYear()

const searchData = {
  'DocModel': 'SampleOrderVoucherModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': currentMonth === 0 ? (currentYear - 1) : currentYear + '-' + (currentMonth < 10 ? (currentMonth === 0 ? 12 : '0' + currentMonth) : currentMonth),
      'subtype': 'month',
      'key': 'prepareddate',
      'value-format': 'yyyy-MM',
      'clearable': true,
      'placeholder': '期间'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'pk_org',
      'placeholder': '核算账簿',
      'dataSourceCode': 'nc_org'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'status',
      'placeholder': '凭证状态',
      'dataSourceCode': 'sample_voucher_status'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': 2,
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'source_type',
      'placeholder': '税费类型',
      'dataSourceCode': 'sample_order_type'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: false
  },
  searchList: {}

}

export default searchData

/*
 * @Descripttion: 仓储物流费用单
 * @Author: etong
 * @Date: 2021-11-20 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-02-20 16:12:34
 */
const currentMonth = new Date().getMonth()
const currentYear = new Date().getFullYear()
const result = currentMonth === 0 ? (currentYear - 1) : currentYear + '-' + (currentMonth < 10 ? (currentMonth === 0 ? 12 : '0' + currentMonth) : currentMonth)
const searchData = {
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [{
    'type': 'date',
    'subtype': 'month',
    'width': '150px',
    'value': result + '-01',
    'format': 'yyyy-MM-dd',
    'value-format': 'yyyy-MM-dd',
    'placeholder': '当前账期',
    'clearable': true,
    'class': 'filter-item',
    'key': 'expense_bill_time',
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
    'key': 'receive_company_code',
    'placeholder': '主体公司',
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
    'key': 'provider_code',
    'placeholder': '物流供应商',
    'dataSourceCode': 'GetProvideIdList'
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
    'placeholder': '物料分类',
    'class': 'filter-item',
    'key': 'logistics_expense_type',
    'dataSourceCode': 'logistics_expense_type',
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
    'placeholder': '账单类型',
    'class': 'filter-item',
    'key': 'bill_type',
    'dataSourceCode': 'logistics_expense_bill_type',
    sort: 0
  }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetLogisticsExpenseBillList'
    }
  },
  searchList: {

  }

}

export default searchData

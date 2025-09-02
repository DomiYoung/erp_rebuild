/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-01 16:19:33
 */
const searchData = {
  // 账单模板配置
  'DocModel': 'jdpop_insurance_bill',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '交易类型',
      'class': 'filter-item',
      'key': 'accrual_type',
      'dataSourceCode': 'NoSrcOrderBusinessType_内部转移定价',
      sort: 0
    },
    // 开始日期
    {
      'type': 'date',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'key': 'period_start',
      'placeholder': '期间始'
    },
    // 结束日期
    {
      'type': 'date',
      'span': '4',
      'class': 'filter-item',
      'value-format': 'yyyy-MM',
      'value': '',
      'subtype': 'month',
      'key': 'period_end',
      'clearable': true,
      'placeholder': '期间止'
    },
    // 采购方
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'key': 'purchase_code',
      'placeholder': '采购方',
      'clearable': true,
      'value': '',
      'dataSourceCode': 'GetInternalCompanyList',
      sort: 0
    },
    // 销售方
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'key': 'sell_code',
      'placeholder': '销售方',
      'clearable': true,
      'value': '',
      'dataSourceCode': 'GetInternalCompanyList',
      sort: 0
    },
    // 业务类型
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'key': 'status',
      'placeholder': '状态',
      'clearable': true,
      'value': '',
      'dataSourceCode': 'internal_service_fee_tbl_status',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/finance/InternalServiceFeeRuleDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetList'
    }
  }

}

export default searchData

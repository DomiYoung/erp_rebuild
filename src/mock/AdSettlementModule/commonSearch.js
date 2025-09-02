const searchData = {
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'settlement_no',
      'placeholder': '结算单号'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      remote: true,
      'placeholder': '红人',
      'class': 'filter-item',
      'key': 'celebrity_id',
      'keyName': 'celebrity_name',
      'dataSourceCode': 'GetCelebrityByConditionForRemote',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      remote: true,
      'placeholder': '红人结算公司',
      'class': 'filter-item',
      'key': 'hr_organ_id',
      'keyName': 'hr_organ_name',
      'dataSourceCode': 'GetHrOrganListRometeByName',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '结算单状态',
      'key': 'settlement_status',
      'dataSourceCode': 'ad_settlement_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '审批状态',
      'key': 'bpm_approval_status',
      'dataSourceCode': 'bpm_approval_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '付款状态',
      'key': 'hr_pay_status',
      'dataSourceCode': 'ad_settlement_pay_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '开票状态',
      'key': 'hr_invoice_status',
      'dataSourceCode': 'ad_hr_invoice_type_status',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'month',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-01',
      'value-format': 'yyyy-MM-01',
      'placeholder': '账期',
      'clearable': true,
      'class': 'filter-item',
      'key': 'settlement_date',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'finance_income_no',
      'placeholder': '推广号'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: false
  }
}

export default searchData

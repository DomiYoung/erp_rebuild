/*
 * @Descripttion: 广告验收
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-25 11:01:58
 */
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
      'key': 'settlement_no',
      'placeholder': '结算单号'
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
      'key': 'finance_income_no',
      'placeholder': '推广号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'finance_id',
      'placeholder': '推广id'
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
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '状态',
      'key': 'invoice_status',
      'dataSourceCode': 'ad_settlement_invoice_status',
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
      'type': 'date',
      'width': '150px',
      'subtype': 'month',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM-01',
      'placeholder': '账期',
      'clearable': true,
      'class': 'filter-item',
      'key': 'settlement_date',
      sort: 0
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_name',
      'placeholder': '创建人'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetAdPaymentRecordList'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false
  }
}

export default searchData

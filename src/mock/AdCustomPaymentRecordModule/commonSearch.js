/*
 * @Descripttion: 广告收款认领
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-24 16:43:40
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '120px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'company_name',
      'placeholder': '广告商'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '120px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'business_no',
      'placeholder': '推广单号'
    },
    {
      'type': 'select',
      'span': '4',
      'label': '认领状态',
      'class': 'filter-item',
      'width': '120px',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '认领状态',
      'key': 'claim_status',
      'dataSourceCode': 'ad_claim_status_type',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'pay_no',
      'placeholder': '收款单号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'pay_man',
      'placeholder': '打款人'
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'width': '120px',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '委托协议标记',
      'key': 'delegate_flag',
      'dataSourceCode': 'ad_delegate_flag_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'width': '120px',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '收款银行',
      'key': 'pay_account_bank',
      'dataSourceCode': 'GetHongrenBank',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'width': '120px',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '收款账户',
      'key': 'account_no',
      'dataSourceCode': 'GetHongreAccount',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'width': '120px',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '收款公司',
      'key': 'company_body',
      'dataSourceCode': 'GetHongrenCompany',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '收款开始时间',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'begin_pay_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'label': '收款结束时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '收款结束时间',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'end_pay_time',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'width': '120px',
      'value': '-1',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '无需认领',
      'key': 'not_need_claim',
      'dataSourceCode': 'ad_not_need_claim',
      sort: 0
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
    inline: false,
    'formItemList': [
      // {
      //   'type': 'switch',
      //   'appearance': 'checkbox',
      //   'span': '12',
      //   'class': 'filter-item',
      //   'label': '',
      //   'true-label': 1,
      //   'false-label': 0,
      //   'value': '',
      //   'multiple': false,
      //   'clearable': true,
      //   'placeholder': '无需认领',
      //   'key': 'not_need_claim',
      //   sort: 0
      // }
    ]
  }
}

export default searchData

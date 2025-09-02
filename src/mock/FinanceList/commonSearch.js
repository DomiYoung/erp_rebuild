/*
 * @Descripttion: 待验收广告列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-01-04 18:55:57
 */
const searchData = {
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'promote_no',
      'placeholder': '推广号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'project_name',
      'placeholder': '广告名称'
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
      'placeholder': '广告商',
      'class': 'filter-item',
      'key': 'vendor_id',
      'keyName': 'vendor_name',
      'dataSourceCode': 'GetKolCompanyList',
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
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'contract_no',
      'placeholder': '合同号'
    },
    {
      'type': 'select',
      'span': '4',
      'label': '广告类型',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择广告类型',
      'key': 'ads_type_value',
      'dataSourceCode': 'ads_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'label': '收款状态',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择收款状态',
      'key': 'vendor_pay_status',
      'dataSourceCode': 'ad_vendor_pay_status',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      code: 'ExectingList' // 用来获取queryName
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '实际投放日期起',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '实际投放日期起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_actual_publish_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '实际投放日期止',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '实际投放日期止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'end_actual_publish_time',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'label': '对接人',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择对接人',
        'key': 'transact_user_id',
        'dataSourceCode': 'GetAdsTransactor',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'label': '执行人',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择执行人',
        'key': 'exec_user_id',
        'dataSourceCode': 'GetAdsTransactor',
        sort: 0
      }
    ]
  }
}

export default searchData

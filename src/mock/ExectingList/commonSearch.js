/*
 * @Descripttion: 未发布广告列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: your name
 * @LastEditTime: 2022-07-05 14:25:12
 */
const searchData = {
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'project_no',
      'placeholder': '项目号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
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
      'label': '合作形式',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择合作形式',
      'key': 'cele_work_type_value',
      'dataSourceCode': 'cele_work_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'label': '投放平台',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择投放平台',
      'key': 'cele_plateform_code_value',
      'dataSourceCode': 'cele_plateform_code',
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
        'label': '预计投放时间起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '预计投放时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_plan_publish_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '预计投放时间止',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '预计投放时间止',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'end_plan_publish_time',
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

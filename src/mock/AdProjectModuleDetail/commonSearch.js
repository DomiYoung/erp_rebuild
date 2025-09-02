/*
 * @Descripttion: 广告项目列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: your name
 * @LastEditTime: 2022-05-30 16:40:36
 */
const searchData = {
  'DocModel': 'AdProjectModule',
  'isShowMore': true, // 是否展示筛选条件插槽
  'searchHeaderList': [{
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'project_no',
      'placeholder': '广告项目号1'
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
      'dataSourceCode': 'GetAdsAgency',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'brand_name',
      'placeholder': '品牌'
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
      'dataSourceCode': 'GetHrOrganListRometeByName',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '销售方',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '请选择销售方',
      'key': 'paid_account_kol_value',
      'dataSourceCode': 'GetAdPaidAccountKols',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'promote_no',
      'placeholder': '推广号'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    isShowExport: true,
    createOptions: {
      label: '新建',
      url: '/hr/commonForm/advertising/AdProjectModule?type=1' // 将要前往的路径
    },
    exportOptions: {
      'queryName': 'GetAdProjectList'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [{
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'width': '100%',
        'label': '创建人',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'create_name',
        'placeholder': '创建人'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_create_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '创建时间止',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'end_create_time',
        sort: 0
      }
    ]
  }

}

export default searchData

/*
 * @Descripttion: 平台系统管理
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: your name
 * @LastEditTime: 2023-11-29 14:17:22
 */
const searchData = {
  'DocModel': 'DataDistribution',
  'isShowMore': true,
  'searchHeaderList': [{
    'type': 'select',
    'class': 'filter-item',
    'value': '',
    'multiple': false,
    'clearable': true,
    'filterable': true,
    'placeholder': '请选择主数据类型',
    'key': 'business_type',
    'dataSourceCode': 'BusinessType',
    sort: 0
  },
  {
    'type': 'select',
    'class': 'filter-item',
    'value': '',
    'multiple': false,
    'clearable': true,
    'filterable': true,
    'placeholder': '请选择平台系统名称',
    'key': 'platform_id',
    'dataSourceCode': 'GetPlatformSystemList',
    sort: 0
  },
  {
    'type': 'select',
    'class': 'filter-item',
    'value': '',
    'multiple': false,
    'clearable': true,
    'filterable': true,
    'placeholder': '请选择发布结果',
    'key': 'result',
    'dataSourceCode': 'DataDistributionResult',
    sort: 0
  },
  {
    'type': 'input',
    'class': 'filter-item',
    'width': '150px',
    'label': '请输入分发KEY值',
    'value': '',
    'subtype': 'text',
    'clearable': true, // 只对单选下拉起效果
    'key': 'business_key',
    'placeholder': '请输入分发KEY值'
  }

  ],
  searchButton: {
    isShowExport: false,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/product/PlatformApiManagement'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [{
      'type': 'date',
      'subtype': 'date',
      'span': '12',
      'label': '创建时间起',
      'value': '',
      'width': '100%',
      'format': 'yyyy-MM-dd 00:00:00',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '12',
      'value': '',
      'label': '创建时间止',
      'format': 'yyyy-MM-dd 23:59:59',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'width': '100%',
      'key': 'create_time_end',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '12',
      'label': '更新时间起',
      'value': '',
      'width': '100%',
      'format': 'yyyy-MM-dd 00:00:00',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '更新时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'update_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '12',
      'value': '',
      'label': '更新时间止',
      'format': 'yyyy-MM-dd 23:59:59',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '更新时间止',
      'clearable': true,
      'class': 'filter-item',
      'width': '100%',
      'key': 'update_time_end',
      sort: 0
    }
    ]
  }

}

export default searchData

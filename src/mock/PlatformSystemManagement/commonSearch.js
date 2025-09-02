/*
 * @Descripttion: 平台系统管理
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-17 13:13:01
 */
const searchData = {
  'DocModel': 'PlatformSystemManagement',
  'isShowMore': true,
  'searchHeaderList': [{
      'type': 'select',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择平台系统名称',
      'key': 'id',
      'dataSourceCode': 'GetPlatformSystemList',
      sort: 0
    },
    {
      'type': 'select',
      'label': '状态',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择状态',
      'key': 'status',
      'dataSourceCode': 'PlatformSystemStatus',
      sort: 0
    }

  ],
  searchButton: {
    isShowExport: false,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/product/PlatformSystemManagement'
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
        'key': 'create_user_name',
        'placeholder': '创建人'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'width': '100%',
        'label': '更新人',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'update_user_name',
        'placeholder': '更新人'
      },
      {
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

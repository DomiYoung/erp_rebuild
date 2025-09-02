/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-11 14:57:04
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-18 10:17:29
 */
// 换货单处理单
const searchData = {
  'DocModel': 'ErpaExchangeOrder',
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
      'key': 'exchange_no',
      'placeholder': '换货单号'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'main_warehouse_no',
      'placeholder': '主仓库',
      'dataSourceCode': 'ExchangeOrderWarehouse'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'slave_warehouse_no',
      'placeholder': '被换仓库',
      'dataSourceCode': 'ExchangeOrderWarehouse'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'from_company',
      'placeholder': '换出货主',
      'dataSourceCode': 'exchange_company'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'to_company',
      'placeholder': '换入货主',
      'dataSourceCode': 'exchange_company'
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourceCode': 'exchange_status_DropDownList'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px',
    inline: false,
    'formItemList': [
      {
        'type': 'select',
        'span': '12',
        'width': '100%',
        'label': '操作类型',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'operation_type',
        'placeholder': '操作类型',
        'dataSourceCode': 'ExchangeOperationType'
      },
      {
        'type': 'select',
        'width': '100%',
        'span': '12',
        'class': 'filter-item',
        'label': '换货方案',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'exchange_type',
        'placeholder': '换货方案',
        'dataSourceCode': 'exchange_type'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '换货时间起',
        'value': '',
        'width': '130px',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '换货时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'start_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '换货时间止',
        'value': '',
        'width': '130px',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '换货时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'end_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
        'width': '130px',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'start_create_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间止',
        'value': '',
        'width': '130px',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'end_create_time',
        sort: 0
      }
    ]
  }
}

export default searchData

/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-11 14:57:04
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-15 11:39:18
 */
// 换货单待处理
const searchData = {
  'DocModel': 'ErpaPreExchangeOrder',
  'isShowMore': false,
  'searchHeaderList': [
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
      'key': 'operation_type',
      'placeholder': '操作类型',
      'dataSourceCode': 'ExchangeOperationType'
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
      'key': 'exchange_type',
      'placeholder': '换货方案',
      'dataSourceCode': 'exchange_type'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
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
      'span': '6',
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
    }

  ]
}

export default searchData

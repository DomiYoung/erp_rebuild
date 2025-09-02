/*
 * @Descripttion:
 * @Author: jiayi
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: your name
 * @LastEditTime: 2022-07-05 14:24:17
 */
const searchData = {
  // 到货单
  'DocModel': 'PurchaseArrivalInformationDetailList',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'spec_no',
      'placeholder': '货品编码/货品名称'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'aog_no',
      'placeholder': '到货单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'cite_no',
      'placeholder': '采购单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'wdt_purchase_no',
      'placeholder': '旺店通采购单号'
    }
  ],
  // searchButton: {
  //   isShowExport: true,
  //   exportOptions: {
  //     label: '导出'
  //   }
  // },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    'formItemList': [ // 折叠菜单中的配置项
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '到货单时间起',
        'value': '',
        'width': '130px',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '到货单时间起',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'aog_start_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '到货单时间止',
        'value': '',
        'width': '130px',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '到货单时间止',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'aog_end_time',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '创建人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'create_user_name',
        'placeholder': '创建人'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '更新人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'update_user_name',
        'placeholder': '更新人'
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
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'create_start_time',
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
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'create_end_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间起',
        'value': '',
        'width': '130px',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '更新时间起',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'update_start_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间止',
        'value': '',
        'width': '130px',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '更新时间止',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'update_end_time',
        sort: 0
      }
    ]
  }

}

export default searchData

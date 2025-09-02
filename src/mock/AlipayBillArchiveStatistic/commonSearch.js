/*
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-01-04 19:39:55
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'month',
      'clearable': true,
      'key': 'bill_time',
      'value-format': 'yyyy-MM',
      'format': 'yyyy-MM',
      'placeholder': '账期'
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
      'placeholder': '店铺',
      'class': 'filter-item',
      'key': 'shop_no',
      'keyName': 'shop_name',
      'dataSourceCode': 'shop_tbl_bill',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'user_id',
      'placeholder': '账号'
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
      'key': 'status',
      'dataSourceCode': 'ValidOrInvalid',
      sort: 0
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'AlipayBillArchiveStatistic'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': []
  }
}

export default searchData

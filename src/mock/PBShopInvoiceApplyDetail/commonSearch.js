/*
 * @Descripttion: PB店铺开票申请
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-07-16 18:06:22
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'label': '明细状态',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '明细状态',
      'key': 'line_status',
      'dataSourceCode': 'recon_line_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'label': '平台订单号',
      'subtype': 'text',
      'clearable': true,
      'key': 'source_data_no',
      'placeholder': '平台订单号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'label': '旺店通订单号',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_trade_no',
      'placeholder': '旺店通订单号'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetPBShopReconApplyDetailList',
      label: '导出'
    }
  },
  searchList: {

  }
}
export default searchData
